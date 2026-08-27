const express=require("express"); const db=require("../db/database"); const auth=require("../middleware/auth");
const router=express.Router(); router.use(auth);
router.get("/",(req,res)=>res.json(db.prepare(`
  SELECT id,bill_month,bill_number,amount,due_date,status,units FROM bills WHERE user_id=? ORDER BY due_date DESC
`).all(req.user.id)));
router.get("/current",(req,res)=>{
  res.json(db.prepare(`SELECT * FROM bills WHERE user_id=? ORDER BY due_date DESC LIMIT 1`).get(req.user.id)||null);
});
router.get("/:id",(req,res)=>{
  const b=db.prepare(`SELECT * FROM bills WHERE id=? AND user_id=?`).get(req.params.id,req.user.id);
  if(!b) return res.status(404).json({error:"Bill not found"}); res.json(b);
});
module.exports=router;
