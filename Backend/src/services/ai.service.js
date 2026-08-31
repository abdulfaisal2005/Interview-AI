import { GoogleGenAI} from "@google/genai";
import config from "../config/config.js";
import {z} from "zod/v3";
import {zodToJsonSchema} from "zod-to-json-schema";

const ai = new GoogleGenAI({
    apiKey: config.GOOGLE_GENAI_API_KEY
})

const interviewReportSchema = z.object({

    matchScore : z.number().min(0).max(100).describe("A score between 0 to 100 indicating how well the candidate's profile matches the job description"),
    goodAt : z.array(z.object({
        skill : z.string().describe("A strength or skill the candidate is already good at"),
        reason : z.string().describe("Short reason based on the resume, self description, and job description")
    })).describe("Clear strengths the candidate can confidently mention in interview").min(3),
    needsPractice : z.array(z.object({
        skill : z.string().describe("A skill or area the candidate should practice more"),
        suggestion : z.string().describe("A short practical suggestion to improve this area")
    })).describe("Important areas where the candidate needs more practice for this role").min(3),
    title:z.string().describe("The title of the job for which the interview report is generated"),

})

async function generateInterviewReport({resume,selfDescription,jobDescription}) { 

    const prompt = `Generate a simple interview readiness report for a candidate with the following details.
    Focus only on what the candidate is good at and what they need to practice.
    Return only the requested JSON fields.

    Resume : ${resume}
    Self Description : ${selfDescription}
    Job Description : ${jobDescription}
    `

    // const jsonSchema =  zodToJsonSchema(interviewReportSchema);
    // console.log(jsonSchema);
 const jsonSchema = zodToJsonSchema(interviewReportSchema);

// console.log("========== JSON SCHEMA ==========");
// console.dir(jsonSchema, { depth: null });

// console.log("========== GEMINI CONFIG ==========");
// console.dir({
//     responseMimeType: "application/json",
//     responseSchema: jsonSchema
// }, { depth: null });
    
    const response = await ai.models.generateContent({
        model : 'gemini-3.1-flash-lite',
        contents : prompt,
        config : {
            responseMimeType: "application/json",
            responseJsonSchema: jsonSchema
                }
    });
    // console.log(response.text);
    
    const parsed = JSON.parse(response.text);

    const validated = interviewReportSchema.parse(parsed);

    return validated;
}

export default generateInterviewReport;


