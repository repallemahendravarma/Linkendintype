const userModel=require('../models/user.model.js');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const register=async(req,res)=>{
    try {
        const {username,password,email}=req.body;


        const existing=await userModel.findOne({email});
        if(existing){
            return res.status(400).json({message:"user alerady exists"});
        }
        const hashedpass=await bcrypt.hash(password,10);
        const user=await userModel.create({username,password:hashedpass,email});
        return res.status(201).json({message:`user creadeted succesfully ${username}`});

        
        
    } catch (error) {
        console.error(error.message);
        
    }



}
const login=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const existingemail= await userModel.findOne({email});
        if(!existingemail){
            return res.status(404).json({message:"users not exists"});
        }
       const pass= await bcrypt.compare(password,existingemail.password);
       if(!pass){
        return res.status(404).json({message:"password is not correct"});
       }
       const token=jwt.sign({id:existingemail._id},process.env.JWT_SECRET,{expiresIn:"7d"});
       res.cookie("jwttoken",token,{httpOnly:true,secure:true,sameSite:"strict",maxAge:7*24*60*60*1000});
       
       return res.status(200).json({message:`logined succesfully ${existingemail.username}`},token);

        
    } catch (error) {
        console.log(error.message);
        
    }
}
const logout=async(req,res)=>{
    try {
        res.clearCookie("jwttoken",{httpOnly:true,secure:true,sameSite:"strict"});
        return res.status(200).json({message:"logout succesfully"});
       
    } catch (error) {
          console.log(error.message);
        
    }
}
module.exports={register,login,logout};