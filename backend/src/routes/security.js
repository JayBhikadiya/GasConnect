const express=require("express"); const db=require("../db/database"); const auth=require("../middleware/auth");
const router=express.Router(); router.use(auth);
router.get("/",(req,res)=>res.json({
  twoFactorEnabled:Boolean(req.user.two_factor_enabled),
  loginAlerts:true,
  encryption:"TLS in transit; passwords hashed with bcrypt"
}));
router.post("/2fa",(req,res)=>{
  const enabled=Boolean(req.body.enabled);
  db.prepare(`UPDATE users SET two_factor_enabled=? WHERE id=?`).run(enabled?1:0,req.user.id);
  db.prepare(`INSERT INTO audit_logs(user_id,action,metadata) VALUES(?,?,?)`).run(
    req.user.id,enabled?"2FA_ENABLED":"2FA_DISABLED","{}"
  );
  res.json({enabled,message:enabled?"Two-factor authentication enabled.":"Two-factor authentication disabled."});
});
router.get("/audit",(req,res)=>res.json(db.prepare(`
  SELECT action,metadata,created_at FROM audit_logs WHERE user_id=? ORDER BY created_at DESC LIMIT 50
`).all(req.user.id)));
module.exports=router;
