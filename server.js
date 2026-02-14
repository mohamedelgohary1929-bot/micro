require("dotenv").config();

//express
const express=require("express");
const app=express();
const PORT=process.env.PORT || 3000;
const bcrypt=require("bcrypt");
 app.use(express.json());
//dbconnection

const mongoose=require("mongoose");

//create database connection

 async function dbconnection(){

 try{
 await mongoose .connect(process.env.MONGO_URL);
 console.log("connected to database")
 }catch(error){
 console.log("error");
 console.log("database connection failed")
 }
 }

dbconnection();

//require models

const User=require("./modules/user");

app.post("/register",async(req,res)=>{
 try{
 //get data 
 const {username,email,password,role} = req.body;
 //validate data
 if(!username || !email|| !password) return res.status(400).json({msg:"missing data"});
 const existUser = await User.findOne({email});
 if(existUser) return res.status(400).json({msg:"account already exist"});
 //create user
 const hashPassword= await bcrypt.hash(password,10);
 const user= await User.create({
 username,
 email,
 password: hashPassword,
 role
 });
 //response
 res.status(201).json({
 msg:"done created user",
 data: user,
 });

 }catch(error)
 {
 console.log(error);
 }
});

// login
app.post("/login", async (req, res) => {
 try {
 const { email, password } = req.body;

 // validate
 if (!email || !password)
 return res.status(400).json({ msg: "missing data" });

 // check user
 const user = await User.findOne({ email });
 if (!user)
 return res.status(400).json({ msg: "Account not found" });

 // compare password
 const isMatch = await bcrypt.compare(password, user.password);
 if (!isMatch)
 return res.status(400).json({ msg: "invalid password" });


 // const authCode= buffer.from (user._id.toString()).toString("base64");

 res.status(200).json({
 msg: "login successful",
 data: user,
 });

 } catch (error) {
 console.log(error);
 res.status(500).json({ msg: "server error" });
 }
});
//listen to server
 
app.listen(PORT,()=>{
 console.log(`server is running on port ${PORT}`);
});