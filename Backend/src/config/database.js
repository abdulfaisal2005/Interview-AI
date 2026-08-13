import mongoose from "mongoose";
import config from "./config.js";

async function connectDB() {

   try {
     await mongoose.connect(config.MONGO_URI);
    console.log("Connected To DB");
   } catch(err) {
    console.log(err);
   }
}

export default connectDB;