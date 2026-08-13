import  config  from "../config/config.js";
import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
import { id } from "zod/v4/locales";

 async function authMiddleware(req,res,next) {

    const accessToken = req.headers.authorization?.split(" ")[1];
   

    if(!accessToken || accessToken === "undefined" || accessToken === "null") {
        return res.status(401).json({
            message:"UnAuthorized Access, token is missing",
        })
    }

    try {
      
        
        const decode = jwt.verify(accessToken,config.JWT_SECRET);
       
        
        const userId = decode._id || decode.id;
     
        
        const user = await userModel.findById(userId);
     
        

        if(!user) {
             return res.status(401).json({
            message:"UnAuthorized Access, User not found",
        })
        }

        req.user = user;
        return next();
    } catch(err) {
      
        
         return res.status(401).json({
            message:"Unauthorized access, token is INVALID",
        })
    }   
}

export default authMiddleware;