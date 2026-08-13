import dotenv from "dotenv";

dotenv.config();


if(!process.env.MONGO_URI) {
    throw new Error("Mongo Uri is not defined in Environment Variables");
}


if(!process.env.JWT_SECRET) {
    throw new Error("JWT Secret key  is not defined in Environment Variables");
}

if(!process.env.GOOGLE_GENAI_API_KEY) {
    throw new Error("Google_GenAI_API key  is not defined in Environment Variables");
}

const config = {
    MONGO_URI : process.env.MONGO_URI,
    JWT_SECRET : process.env.JWT_SECRET,
    GOOGLE_GENAI_API_KEY : process.env.GOOGLE_GENAI_API_KEY
}

export default config;

// tz1X1whqphWI4jAm