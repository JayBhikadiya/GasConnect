require("dotenv").config();
const path=require("path");
const express=require("express");
const cors=require("cors");
const helmet=require("helmet");
const rateLimit=require("express-rate-limit");
const morgan=require("morgan");
require("./db/database");

const app=express();
app.use(helmet({
  contentSecurityPolicy:{
    directives:{"script-src-attr":["'unsafe-inline'"]}
  }
}));
app.use(cors({origin:process.env.CORS_ORIGIN||"http://localhost:4000"}));
app.use(express.json({limit:"100kb"}));
app.use(morgan("combined"));
app.use("/api/auth",rateLimit({windowMs:15*60*1000,max:100,standardHeaders:true,legacyHeaders:false}));
app.get("/api/health",(req,res)=>res.json({status:"ok",service:"gas-utility-portal-api",time:new Date().toISOString()}));
app.use("/api/auth",require("./routes/auth"));
app.use("/api/dashboard",require("./routes/dashboard"));
app.use("/api/bills",require("./routes/bills"));
app.use("/api/payments",require("./routes/payments"));
app.use("/api/refunds",require("./routes/refunds"));
app.use("/api/requests",require("./routes/requests"));
app.use("/api/complaints",require("./routes/complaints"));
app.use("/api/profile",require("./routes/profile"));
app.use("/api/security",require("./routes/security"));
app.use("/api/help",require("./routes/help"));
app.use(express.static(path.join(__dirname,"../../frontend")));
app.use((req,res)=>{
  if(req.path.startsWith("/api/")) return res.status(404).json({error:"API route not found"});
  res.sendFile(path.join(__dirname,"../../frontend/index.html"));
});
const port=Number(process.env.PORT||4000);
app.listen(port,()=>console.log(`Gas Utility Portal running at http://localhost:${port}`));
