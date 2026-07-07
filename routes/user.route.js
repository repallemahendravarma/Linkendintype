const express=require('express');
const router=express.Router();
const {register,login,logout}=require('../controller/authcontroller.js');
router.post('/register',register);
module.exports=router;