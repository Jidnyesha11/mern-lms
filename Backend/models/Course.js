const mongoose=require("mongoose");
const schema=new mongoose.Schema({title:{type:String,required:true,trim:true},description:{type:String,required:true},category:{type:String,required:true},level:{type:String,enum:["Beginner","Intermediate","Advanced"],default:"Beginner"},price:{type:Number,default:0,min:0},thumbnail:{type:String,default:""},instructor:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},published:{type:Boolean,default:true}},{timestamps:true});
module.exports=mongoose.model("Course",schema);
