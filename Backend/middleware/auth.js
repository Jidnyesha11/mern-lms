const jwt=require("jsonwebtoken"),User=require("../models/User");
const protect=async(req,res,next)=>{try{const h=req.headers.authorization;if(!h?.startsWith("Bearer "))return res.status(401).json({success:false,message:"Authentication required."});const d=jwt.verify(h.split(" ")[1],process.env.JWT_SECRET);const u=await User.findById(d.id).select("-password");if(!u)return res.status(401).json({success:false,message:"User not found."});req.user=u;next()}catch(e){res.status(401).json({success:false,message:"Invalid or expired token."})}};
const authorize=(...roles)=>(req,res,next)=>{if(!req.user||!roles.includes(req.user.role))return res.status(403).json({success:false,message:"You do not have permission."});next()};
module.exports={protect,authorize};
