import mongoose from "mongoose";

const blacklistTokenSchema = new mongoose.Schema({
    token : {
        type:String,
        required:[true,"token is required to be added in blacklist"],
         unique:[true,"Token is already balcklisted"]
    }
},{timestamps:true})

const tokenBlacklistModel = mongoose.model("blacklistTokens",blacklistTokenSchema);

export default tokenBlacklistModel;



