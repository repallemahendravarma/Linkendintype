const userModel=require('../models/user.model');
const postModel=require('../models/post.model');
const uploadFile=require('../service/storageservice.js');
const createPost=async(req,res)=>{
    try {
        if(!req.file){
            return res.status(400).json({message:"upload the file"})
        }
        console.log(req.body);
        console.log(req.body.captions);
        console.log(typeof req.body.captions);
        const result=await uploadFile(req.file.buffer);
        const post=await postModel.create({image:result.url,captions:req.body.captions,owner:req.userId})
        await userModel.findByIdAndUpdate(req.userId,{$push:{posts:post._id}},{new:true});
        return res.status(200).json({message:"post created succesfully"})
        
    } catch (error) {
        console.error(error.message);
        
    }


}
const getAllPost=async(req,res)=>{
    try {
        const posts=await postModel.find().populate("owner","username").sort({createdAt:-1})
        return res.status(200).json(posts);
        
    } catch (error) {
        console.error(error.message);
        
    }
}
const getUserPosts=async(req,res)=>{
    try {
        const posts=await userModel.findById(req.userId).populate("posts")
        return res.status(200).json({posts});
        
    } catch (error) {
        console.error(error.message);
        
    }
}
module.exports={createPost,getAllPost,getUserPosts};