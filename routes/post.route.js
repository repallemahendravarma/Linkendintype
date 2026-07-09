const express=require('express');
const router=express.Router();
const multer=require('multer');
const authmiddleware=require('../midlleware/authmiddleware.js');
const {createPost,getAllPost,getUserPosts}=require('../controller/postcontroller.js');
const upload=multer({
    storage:multer.memoryStorage()
})
router.post('/createpost',authmiddleware,upload.single("image"),createPost);
router.get('/get-post',authmiddleware,getAllPost);
router.get('/get-user-post',authmiddleware,getUserPosts);

module.exports=router;