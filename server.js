const dotenv=require('dotenv');
const app=require('./app.js');
const connectDB=require('./db/db.js');
dotenv.config();
connectDB()
.then(()=>{
    app.listen(process.env.PORT,()=>{
    console.log(`server connected succesfully on port number ${process.env.PORT}`);
})

})
.catch((err)=>{
    console.log("mongodb connection error",err);
})


