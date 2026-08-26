const express=require("express"); const db=require("../db/database"); const auth=require("../middleware/auth"); const {z}=require("zod"); const validate=require("../middleware/validate");
const router=express.Router(); router.use(auth);
router.get("/",(req,res)=>res.json(db.prepare(`
 SELECT p.*,b.bill_number FROM payments p LEFT JOIN bills b ON b.id=p.bill_id WHERE p.user_id=? ORDER BY p.created_at DESC
`).all(req.user.id)));
router.get("/:transactionId/status",(req,res)=>{
  const payment=db.prepare(`SELECT p.transaction_id,p.amount,p.status,b.bill_number,b.status AS bill_status FROM payments p LEFT JOIN bills b ON b.id=p.bill_id WHERE p.transaction_id=? AND p.user_id=?`).get(req.params.transactionId,req.user.id);
  if(!payment) return res.status(404).json({error:"Payment not found"});
  res.json({status:payment.status,billStatus:payment.bill_status,transactionId:payment.transaction_id,billNumber:payment.bill_number,amount:payment.amount});
});
router.post("/create-order",validate(z.object({billId:z.number().int().positive(),method:z.enum(["UPI","CARD","NETBANKING"])})),(req,res)=>{
  if(process.env.PAYMENT_PROVIDER&&process.env.PAYMENT_PROVIDER!=="mock")
    return res.status(503).json({error:"The configured payment provider has no verified adapter yet. Keep PAYMENT_PROVIDER=mock until the official provider integration is installed."});
  const bill=db.prepare(`SELECT * FROM bills WHERE id=? AND user_id=?`).get(req.body.billId,req.user.id);
  if(!bill) return res.status(404).json({error:"Bill not found"});
  if(bill.status==="PAID") return res.status(409).json({error:"Bill already paid"});
  const transactionId="TXN-"+Date.now();
  const r=db.prepare(`INSERT INTO payments(user_id,bill_id,transaction_id,amount,method,status) VALUES(?,?,?,?,?,'PENDING')`).run(
    req.user.id,bill.id,transactionId,bill.amount,req.body.method
  );
  res.status(201).json({paymentId:r.lastInsertRowid,order:{orderId:"ORDER-"+Date.now(),amount:bill.amount,method:req.body.method},status:"PENDING"});
});
router.post("/webhook",validate(z.object({internalPaymentId:z.string().regex(/^\d+$/),status:z.enum(["SUCCESS","FAILED"]),providerPaymentId:z.string().min(1),transactionId:z.string().min(1)})),(req,res)=>{
  if(process.env.PAYMENT_PROVIDER&&process.env.PAYMENT_PROVIDER!=="mock")
    return res.status(503).json({error:"A verified payment-provider webhook adapter is required before enabling live payments."});
  const payment=db.prepare(`SELECT * FROM payments WHERE id=? AND user_id=?`).get(Number(req.body.internalPaymentId),req.user.id);
  if(!payment) return res.status(404).json({error:"Payment not found"});
  if(payment.status!=="PENDING") return res.json({status:payment.status});
  db.prepare(`UPDATE payments SET status=?,transaction_id=? WHERE id=?`).run(req.body.status,req.body.transactionId,payment.id);
  if(req.body.status==="SUCCESS") db.prepare(`UPDATE bills SET status='PAID' WHERE id=?`).run(payment.bill_id);
  db.prepare(`INSERT INTO audit_logs(user_id,action,metadata) VALUES(?,?,?)`).run(req.user.id,`PAYMENT_${req.body.status}`,JSON.stringify({paymentId:payment.id,providerPaymentId:req.body.providerPaymentId}));
  res.json({status:req.body.status});
});
module.exports=router;
