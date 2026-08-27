const express=require("express"); const db=require("../db/database"); const auth=require("../middleware/auth"); const {z}=require("zod"); const validate=require("../middleware/validate");
const router=express.Router(); router.use(auth);
router.get("/",(req,res)=>{
  const profile=db.prepare(`SELECT u.id,u.consumer_id,u.name,u.email,u.phone,u.preferred_language,u.two_factor_enabled,c.address FROM users u LEFT JOIN connections c ON c.user_id=u.id WHERE u.id=?`).get(req.user.id);
  res.json(profile);
});
router.post("/change-request",validate(z.object({field:z.enum(["name","email","phone","address"]),newValue:z.string().trim().min(2).max(150)})),(req,res)=>{
  const current=req.body.field==="address"
    ? db.prepare(`SELECT address value FROM connections WHERE user_id=?`).get(req.user.id)
    : db.prepare(`SELECT ${req.body.field} value FROM users WHERE id=?`).get(req.user.id);
  if(!current) return res.status(404).json({error:"Profile field not found"});
  const r=db.prepare(`INSERT INTO profile_change_requests(user_id,field_name,old_value,new_value) VALUES(?,?,?,?)`)
    .run(req.user.id,req.body.field,current.value,req.body.newValue);
  res.status(201).json({id:r.lastInsertRowid,status:"PENDING",message:"Correction request submitted for verification."});
});
router.post("/language",validate(z.object({language:z.string().min(2).max(10)})),(req,res)=>{
  db.prepare(`UPDATE users SET preferred_language=? WHERE id=?`).run(req.body.language,req.user.id);
  res.json({message:"Language preference updated."});
});
module.exports=router;
