const userModel=require('../models/user.model.js');
const bcrypt=require('bcrypt');
const register=async(req,res)=>{
    try {
        const {username,password,email}=req.body;


        const existing=await userModel.findOne({email});
        if(existing){
            return res.status(400).json({message:"user alerady exists"});
        }
        const hashedpass=await bcrypt.hash(password,10);
        const user=await userModel.create({username,password:hashedpass,email});
        return res.status(201).json({message:"user creadeted succesfully"});

        
        
    } catch (error) {
        console.error(error.message);
        
    }



}
const login=async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}
const logout=async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}
module.exports={register,login,logout};