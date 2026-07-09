const jwt=require('jsonwebtoken');
const authmiddleware=async(req,res,next)=>{
    const token=req.cookies?.jwttoken || req.headers['authorization']?.split(' ')[1];
    if(!token){
        return res.status(401).json({message:"invalid token"})
    }
    try {
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.userId=decoded.id;
        next();
        
    } catch (error) {
        console.log(error.message);
        
    }

}
module.exports=authmiddleware;