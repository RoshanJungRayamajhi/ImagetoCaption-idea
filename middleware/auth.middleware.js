const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');


module.exports.authenticate = async(req,res,next)=>{
   const token = req.cookies.token;
   if(!token){
    return res.status(401).json({message:"Unauthorized"})
   }
    try {
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        const user = await userModel.findById({_id:decode.id})
        if(!user){
            return res.status(401).json({message:"Unauthorized"})
        }
        req.user = user;
       next();
    } catch (error) {
        res.status(401).json({message:error.message} )
        
    }
}