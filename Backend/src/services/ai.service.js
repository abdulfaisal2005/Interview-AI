import { GoogleGenAI} from "@google/genai";
import config from "../config/config.js";
import {z} from "zod/v3";
import {zodToJsonSchema} from "zod-to-json-schema";

const ai = new GoogleGenAI({
    apiKey: config.GOOGLE_GENAI_API_KEY
})

const interviewReportSchema = z.object({

    matchScore : z.number().min(0).max(100).describe("A score between 0 to 100 indicating how well the candidate's profile matches the job description"),
    technicalQuestions : z.array(z.object({
        question : z.string().describe("The technical question can be asked in the interview"),
        intention : z.string().describe("The intention of interviewer behind asking this question"),
        answer : z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them").min(4),
    behavioralQuestions : z.array(z.object({
        question : z.string().describe("The behavioral question can be asked in the interview"),
        intention : z.string().describe("The intention of interviewer behind asking this question"),
        answer : z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them").min(4),
    skillGaps : z.array(z.object({
        skill : z.string().describe("The skill which candidate is lacking"),
        severity : z.enum(["low","medium","high"]).describe("The severity of this skill gap, i.e how important that skill is!")
    })).describe("List of skill gaps in the candidate profile along with their severity").min(4),
    preparationPlan : z.array(z.object({
        day : z.number().describe("The day number in the preparation plan, starting from 1"),
        focus : z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc"),
        tasks : z.array(z.string().describe("Lists of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or practice questions etc")),
    })).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively").min(7),
    title:z.string().describe("The title of the job for which the interview report is generated"),

})

async function generateInterviewReport({resume,selfDescription,jobDescription}) { 

    const prompt = `Generate an interview report for a candidate with the following details :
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
    console.log(response.text);
    
    const parsed = JSON.parse(response.text);

    const validated = interviewReportSchema.parse(parsed);

    return validated;
}

export default generateInterviewReport;


