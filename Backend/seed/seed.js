require("dotenv").config();
const bcrypt=require("bcryptjs"),mongoose=require("mongoose"),connect=require("../config/db"),User=require("../models/User"),Course=require("../models/Course"),Lesson=require("../models/Lesson");
(async()=>{try{await connect();await User.deleteMany({});await Course.deleteMany({});await Lesson.deleteMany({});
const pass=await bcrypt.hash("Password123!",12);
const instructor=await User.create({name:"Novexa Instructor",email:"instructor@novexa.com",password:pass,role:"instructor"});
await User.create({name:"Novexa Student",email:"student@novexa.com",password:pass,role:"student"});
const cs=await Course.insertMany([
{title:"MERN Stack Fundamentals",description:"Learn MongoDB, Express, React and Node by building a full-stack application.",category:"Web Development",level:"Beginner",instructor:instructor._id},
{title:"Modern React Development",description:"Build responsive React interfaces with components, routing, state and APIs.",category:"Frontend",level:"Intermediate",instructor:instructor._id}]);
await Lesson.insertMany([
{course:cs[0]._id,title:"MERN Architecture",description:"Understand the stack.",duration:18,order:1},
{course:cs[0]._id,title:"Express REST APIs",description:"Create backend APIs.",duration:25,order:2},
{course:cs[1]._id,title:"React Components",description:"Build reusable components.",duration:20,order:1}]);
console.log("Seed complete. instructor@novexa.com / Password123!");await mongoose.connection.close()}catch(e){console.error(e);process.exit(1)}})();