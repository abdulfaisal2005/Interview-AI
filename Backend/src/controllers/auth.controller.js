import userModel from "../models/user.model.js";
import crypto from "crypto";
import jwt from "jsonwebtoken"
import config from "../config/config.js";
import sessionModel from "../models/session.model.js";
import { log } from "console";
// import tokenBlacklistModel from "../models/blacklist.model.js";


export async function registerUserController(req,res) {
        const {username,email,password} = req.body;

        if(!username || !email || !password) {
            return res.status(400).json({
                message : "Please provide username, email and password",
            })
        }

        const isUserAlreadyExists = await userModel.findOne({
            $or : [{username},{email}]
        })

        if(isUserAlreadyExists) {
            return res.status(400).json({
                message:"Account already exists with this email address or unsername",
            })
        }

        const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");

        const user = await userModel.create({
            username,
            email,
            password:hashedPassword,
        })

        const refreshToken = jwt.sign(
            {id:user._id},
            config.JWT_SECRET,
            {expiresIn:"7d"}
        );

        const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");
        const session = await sessionModel.create({
            user : user._id,
            refreshTokenHash,
            ip:req.ip,
            userAgent:req.headers["user-agent"],
        })

        const accessToken = jwt.sign({
            id:user._id,
            sessionId : session._id,
        },config.JWT_SECRET,{
            expiresIn:"15m"
        })

        res.cookie("refreshToken",refreshToken,{
            httpOnly:true,
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        })


res.status(201).json({
    message:"User registered Successfully",
    user:{
        id:user._id,
        username:user.username,
        email:email
    },
    accessToken
})
};

export async function login(req,res) {

    const {email,password} = req.body;

    const user = await userModel.findOne({ email });

    if(!user) {
        return res.status(401).json({
            message:"User not found!! Register",
        })
    }

    const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");

    const isPasswordValid = hashedPassword === user.password;
    if(!isPasswordValid) {
        return res.status(200).json({
            message:"Invalid Email or Password",
        })
    }

    const refreshToken = jwt.sign({
        id:user._id
    },config.JWT_SECRET,{
        expiresIn:"7d"
    })

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.create({
        user : user._id,
        refreshTokenHash,
        ip:req.ip,
        userAgent:req.headers["user-agent"]
    })

    const accessToken = jwt.sign({
        id:user._id,
        sessionId : session._id
    },config.JWT_SECRET,{
        expiresIn:"15m"
    })

    res.cookie("refreshToken",refreshToken,{
        httpOnly:true,
        secure:false,
        sameSite:"strict",
        maxAge:7*24*60*60*1000,
    })
    
    res.status(200).json({
        message:"User LoggedIn Successfully",
        user : {
            username:user.username,
        email:user.email,
        },
        accessToken
    })
}

export async function getMe(req,res) {

    const token = req.headers.authorization?.split(" ")[1];
    if(!token) {
        return res.status(401).json({
            message:"token not found",
        })
    }

    const decoded = jwt.verify(token,config.JWT_SECRET);

    const user = await userModel.findById(decoded.id);

    res.status(200).json({
        message : "User fetched Successfully",
        user : {
            username : user.username,
            email : user.email
        }
    })
}

export async function refreshToken(req,res) {
    // console.log(req.cookies);
    const refreshToken = req.cookies.refreshToken;
    // console.log(refreshToken);
    

    if(!refreshToken) {
        return res.status(401).json({
            message:"Refresh Token not found"
        })
    }

    const decoded = jwt.verify(refreshToken,config.JWT_SECRET);
    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.findOne({
        refreshTokenHash,
        revoked:false
    })

    // console.log(session);
    

    if(!session) {
        return res.status(401).json({
            message:"Invalid refresh Token",
        })
    }
    
    const accessToken = jwt.sign({
        id:decoded.id
    },config.JWT_SECRET,{
        expiresIn:"15m"
    })

    const newRefreshToken = jwt.sign({
        id:decoded.id,
    },config.JWT_SECRET,{
        expiresIn:"7d"
    })
    // console.log(newRefreshToken);
    
    const newRefreshTokenHash = crypto.createHash("sha256").update(newRefreshToken).digest("hex");
    // console.log(newRefreshTokenHash);
    
    session.refreshTokenHash = newRefreshTokenHash;
    await session.save();
    // console.log(session);
    

    res.cookie("refreshToken",newRefreshToken,{
        httpOnly:true,
        secure:false,
        sameSite:"strict",
        maxAge:7*60*24*60*1000
    })

    res.status(200).json({
        message:"Access Token refreshed Successfully",
        accessToken
    })
}

export async function logout(req,res) {

    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken) {
         return res.status(401).json({
            message:"Refresh token not found",
        })
    }

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");
    
    const session = await sessionModel.findOne({
        refreshTokenHash,
        revoked:false,
    })

    if(!session) {
         return res.status(401).json({
            message:"Session Not Found",
        })
    }

    session.revoked = true;
    await session.save();
   
    

    res.clearCookie("refreshToken");

    res.status(200).json({
        message:"Logged Out Successfully",
    })
    
}

