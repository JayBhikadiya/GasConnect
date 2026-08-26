const express=require("express"); const db=require("../db/database"); const auth=require("../middleware/auth"); const {z}=require("zod"); const validate=require("../middleware/validate");
const router=express.Router(); router.use(auth);
router.get("/",(req,res)=>res.json(db.prepare(`SELECT * FROM refunds WHERE user_id=? ORDER BY created_at DESC`).all(req.user.id)));
router.get("/:id",(req,res)=>{
  const r=db.prepare(`SELECT * FROM refunds WHERE id=? AND user_id=?`).get(req.params.id,req.user.id);
  if(!r) return res.status(404).json({error:"Refund not found"}); res.json(r);
});
router.post("/",validate(z.object({paymentId:z.number().int().positive(),reason:z.string().trim().min(5).max(500)})),(req,res)=>{
  const payment=db.prepare(`SELECT * FROM payments WHERE id=? AND user_id=?`).get(req.body.paymentId,req.user.id);
  if(!payment) return res.status(404).json({error:"Payment not found"});
  if(payment.status!=="SUCCESS") return res.status(409).json({error:"Only successful payments can be refunded."});
  const existing=db.prepare(`SELECT id FROM refunds WHERE payment_id=? AND status NOT IN ('REFUNDED','REJECTED')`).get(payment.id);
  if(existing) return res.status(409).json({error:"A refund request already exists for this payment."});
  const refundNumber="RF-"+Date.now();
  const expectedDate=new Date(Date.now()+7*24*60*60*1000).toISOString().slice(0,10);
  const result=db.prepare(`INSERT INTO refunds(user_id,payment_id,refund_number,amount,status,expected_date) VALUES(?,?,?,?,?,?)`).run(
    req.user.id,payment.id,refundNumber,payment.amount,"PROCESSING",expectedDate
  );
  db.prepare(`INSERT INTO audit_logs(user_id,action,metadata) VALUES(?,?,?)`).run(req.user.id,"REFUND_REQUESTED",JSON.stringify({refundId:result.lastInsertRowid,paymentId:payment.id,reason:req.body.reason}));
  res.status(201).json({id:result.lastInsertRowid,refundNumber,amount:payment.amount,status:"PROCESSING",expectedDate});
});
router.post("/:id/cancel",(req,res)=>{
  const refund=db.prepare(`SELECT * FROM refunds WHERE id=? AND user_id=?`).get(req.params.id,req.user.id);
  if(!refund) return res.status(404).json({error:"Refund not found"});
  if(refund.status!=="PROCESSING") return res.status(409).json({error:"Only processing refund requests can be cancelled."});
  db.prepare(`UPDATE refunds SET status='CANCELLED' WHERE id=?`).run(refund.id);
  db.prepare(`INSERT INTO audit_logs(user_id,action,metadata) VALUES(?,?,?)`).run(req.user.id,"REFUND_CANCELLED",JSON.stringify({refundId:refund.id,refundNumber:refund.refund_number}));
  res.json({id:refund.id,refundNumber:refund.refund_number,status:"CANCELLED"});
});
module.exports=router;
