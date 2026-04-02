
const User=require("../models/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

exports.register=async(req,res)=>{
 const hash=await bcrypt.hash(req.body.password,10);
 const user=await User.create({...req.body,password:hash});
 res.json(user);
}

exports.login=async(req,res)=>{
 const u=await User.findOne({email:req.body.email});
 if(!u) return res.status(400).json({msg:"not found"});

 const ok=await bcrypt.compare(req.body.password,u.password);
 if(!ok) return res.status(400).json({msg:"wrong password"});

 const token=jwt.sign({id:u._id,role:u.role},process.env.JWT_SECRET);
 res.json({token});
}
