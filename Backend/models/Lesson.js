const mongoose=require("mongoose");
const schema=new mongoose.Schema({course:{type:mongoose.Schema.Types.ObjectId,ref:"Course",required:true},title:{type:String,required:true},description:{type:String,default:""},videoUrl:{type:String,default:""},duration:{type:Number,default:0},order:{type:Number,default:1}},{timestamps:true});
schema.index({course:1,order:1}); module.exports=mongoose.model("Lesson",schema);
