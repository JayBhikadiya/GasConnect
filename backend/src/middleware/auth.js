const jwt = require("jsonwebtoken");
const db = require("../db/database");
module.exports = function auth(req,res,next){
  const h=req.headers.authorization||"";
  const token=h.startsWith("Bearer ")?h.slice(7):null;
  if(!token) return res.status(401).json({error:"Authentication required"});
  try{
    const p=jwt.verify(token,process.env.JWT_SECRET||"dev-secret-change-me");
    const user=db.prepare(`
      SELECT id,consumer_id,name,email,phone,preferred_language,two_factor_enabled
      FROM users WHERE id=?
    `).get(p.userId);
    if(!user) return res.status(401).json({error:"User not found"});
    req.user=user; next();
  }catch{
    return res.status(401).json({error:"Invalid or expired token"});
  }
};
