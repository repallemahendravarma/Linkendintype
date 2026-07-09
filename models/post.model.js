const mongoose=require('mongoose');
const postSchema=new mongoose.Schema({
    image:String,
    captions:String,
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }

},{timestamps:true});
const PostSchema=mongoose.model("Post",postSchema);
module.exports=PostSchema;