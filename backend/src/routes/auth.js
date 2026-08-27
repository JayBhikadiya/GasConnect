const express=require("express");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const crypto=require("crypto");
const {z}=require("zod");
const db=require("../db/database");
const validate=require("../middleware/validate");
const router=express.Router();
const otpChallenges=new Map();
setInterval(()=>{
  const now=Date.now();
  for(const [id,challenge] of otpChallenges){
    if(challenge.expiresAt<now) otpChallenges.delete(id);
  }
},60*1000).unref();

const registerSchema=z.object({
  consumerId:z.string().trim().min(3).max(50),
  name:z.string().trim().min(2).max(100),
  email:z.string().trim().email(),
  phone:z.string().trim().min(8).max(20),
  password:z.string().min(8).max(100),
  preferredLanguage:z.string().min(2).max(10).default("en")
});
const loginSchema=z.object({
  consumerId:z.string().trim().min(3).max(50),
  password:z.string().min(8).max(100)
});
const otpSchema=z.object({
  challengeId:z.string().trim().min(20).max(100),
  otp:z.string().regex(/^\d{6}$/)
});
function tokenFor(user){
  return jwt.sign({userId:user.id},process.env.JWT_SECRET||"dev-secret-change-me",{expiresIn:"8h"});
}
router.post("/register",validate(registerSchema),(req,res)=>{
  const {consumerId,name,email,phone,password,preferredLanguage}=req.body;
  const existing=db.prepare(`
    SELECT id FROM users WHERE consumer_id=? OR email=? OR phone=?
  `).get(consumerId,email,phone);
  if(existing) return res.status(409).json({error:"An account already exists for this Consumer ID, email, or phone number."});
  const hash=bcrypt.hashSync(password,12);
  const r=db.prepare(`
    INSERT INTO users(consumer_id,name,email,phone,password_hash,preferred_language)
    VALUES(?,?,?,?,?,?)
  `).run(consumerId,name,email,phone,hash,preferredLanguage);
  const user=db.prepare(`
    SELECT id,consumer_id,name,email,phone,preferred_language,two_factor_enabled
    FROM users WHERE id=?
  `).get(r.lastInsertRowid);
  db.prepare(`INSERT INTO audit_logs(user_id,action,metadata) VALUES(?,?,?)`)
    .run(user.id,"REGISTER",JSON.stringify({consumerId:user.consumer_id}));
  res.status(201).json({
    token:tokenFor(user),
    user:{
      id:user.id,consumerId:user.consumer_id,name:user.name,email:user.email,
      phone:user.phone,preferredLanguage:user.preferred_language,
      twoFactorEnabled:Boolean(user.two_factor_enabled)
    }
  });
});
router.post("/login",validate(loginSchema),(req,res)=>{
  const row=db.prepare(`SELECT * FROM users WHERE consumer_id=?`).get(req.body.consumerId);
  if(!row || !bcrypt.compareSync(req.body.password,row.password_hash))
    return res.status(401).json({error:"Invalid Consumer ID or password."});
  const challengeId=crypto.randomBytes(24).toString("hex");
  const otp=String(crypto.randomInt(0,1000000)).padStart(6,"0");
  otpChallenges.set(challengeId,{userId:row.id,otp,attempts:0,expiresAt:Date.now()+5*60*1000});
  res.json({
    otpRequired:true,
    challengeId,
    maskedPhone:row.phone.replace(/.(?=.{4})/g,"*"),
    demoOtp:otp
  });
});
router.post("/verify-otp",validate(otpSchema),(req,res)=>{
  const challenge=otpChallenges.get(req.body.challengeId);
  if(!challenge || challenge.expiresAt<Date.now()){
    otpChallenges.delete(req.body.challengeId);
    return res.status(401).json({error:"OTP expired. Please log in again."});
  }
  if(challenge.otp!==req.body.otp){
    challenge.attempts++;
    if(challenge.attempts>=5){
      otpChallenges.delete(req.body.challengeId);
      return res.status(401).json({error:"Too many invalid OTP attempts. Please log in again."});
    }
    return res.status(401).json({error:"Invalid OTP."});
  }
  otpChallenges.delete(req.body.challengeId);
  const row=db.prepare(`SELECT * FROM users WHERE id=?`).get(challenge.userId);
  db.prepare(`INSERT INTO audit_logs(user_id,action,metadata) VALUES(?,?,?)`)
    .run(row.id,"LOGIN",JSON.stringify({consumerId:row.consumer_id,otpVerified:true}));
  res.json({
    token:tokenFor(row),
    user:{
      id:row.id,consumerId:row.consumer_id,name:row.name,email:row.email,
      phone:row.phone,preferredLanguage:row.preferred_language,
      twoFactorEnabled:Boolean(row.two_factor_enabled)
    }
  });
});
router.post("/forgot-password",(req,res)=>{
  const schema=z.object({consumerId:z.string().trim().min(3),email:z.string().trim().email()});
  const p=schema.safeParse(req.body);
  if(!p.success) return res.status(400).json({error:"Enter a valid Consumer ID and email."});
  const u=db.prepare(`SELECT id FROM users WHERE consumer_id=? AND email=?`)
    .get(p.data.consumerId,p.data.email);
  if(u) db.prepare(`INSERT INTO audit_logs(user_id,action,metadata) VALUES(?,?,?)`)
    .run(u.id,"PASSWORD_RESET_REQUESTED",JSON.stringify({channel:"demo"}));
  res.json({message:"If the account details match, password-reset instructions will be sent."});
});
module.exports=router;
