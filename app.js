const express=require('express');
const app=express();
const authRoutes=require('./routes/user.route.js');
app.use("/auth",authRoutes);
module.exports=app;
