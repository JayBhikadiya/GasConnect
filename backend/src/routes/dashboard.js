const express=require("express"); const db=require("../db/database"); const auth=require("../middleware/auth");
const router=express.Router(); router.use(auth);
router.get("/",(req,res)=>{
  const currentBill=db.prepare(`SELECT * FROM bills WHERE user_id=? ORDER BY due_date DESC LIMIT 1`).get(req.user.id);
  const lastPayment=db.prepare(`SELECT * FROM payments WHERE user_id=? AND status='SUCCESS' ORDER BY created_at DESC LIMIT 1`).get(req.user.id);
  const connection=db.prepare(`SELECT * FROM connections WHERE user_id=? LIMIT 1`).get(req.user.id);
  const openRequests=db.prepare(`SELECT COUNT(*) count FROM service_requests WHERE user_id=? AND status NOT IN ('COMPLETED','CLOSED')`).get(req.user.id).count;
  res.json({user:req.user,currentBill,lastPayment,connection,openRequests});
});
module.exports=router;
