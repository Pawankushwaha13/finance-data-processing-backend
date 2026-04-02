
const mongoose=require("mongoose");
module.exports=mongoose.model("Record",new mongoose.Schema({
 amount:Number,
 type:{type:String,enum:["income","expense"]},
 category:String,
 date:Date,
 note:String,
 createdBy:{type:mongoose.Schema.Types.ObjectId,ref:"User"}
},{timestamps:true}));
