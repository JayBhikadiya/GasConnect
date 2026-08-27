const express=require("express"); const db=require("../db/database"); const auth=require("../middleware/auth"); const {z}=require("zod"); const validate=require("../middleware/validate");
const router=express.Router(); router.use(auth);
router.get("/",(req,res)=>res.json(db.prepare(`SELECT * FROM complaints WHERE user_id=? ORDER BY created_at DESC`).all(req.user.id)));
router.post("/",validate(z.object({type:z.string().min(2).max(80),description:z.string().min(3).max(1500)})),(req,res)=>{
  const number="CMP-"+Date.now();
  const r=db.prepare(`INSERT INTO complaints(user_id,complaint_number,type,description,status) VALUES(?,?,?,?,?)`)
    .run(req.user.id,number,req.body.type,req.body.description,"OPEN");
  db.prepare(`INSERT INTO audit_logs(user_id,action,metadata) VALUES(?,?,?)`).run(req.user.id,"COMPLAINT_CREATED",JSON.stringify({number}));
  res.status(201).json({id:r.lastInsertRowid,complaintNumber:number,status:"OPEN"});
});
module.exports=router;
