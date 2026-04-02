
const Record=require("../models/Record");
const {validateRecord}=require("../utils/validation");

exports.create=async(req,res)=>{
 const err=validateRecord(req.body);
 if(err) return res.status(400).json({msg:err});

 const r=await Record.create({...req.body,createdBy:req.user.id});
 res.json(r);
}

exports.getAll=async(req,res)=>{

 const filter={};

 if(req.query.type) filter.type=req.query.type;
 if(req.query.category) filter.category=req.query.category;

 const data=await Record.find(filter);

 res.json(data);
}

exports.update=async(req,res)=>{
 const r=await Record.findByIdAndUpdate(req.params.id,req.body,{new:true});
 res.json(r);
}

exports.remove=async(req,res)=>{
 await Record.findByIdAndDelete(req.params.id);
 res.json({msg:"deleted"});
}
