import * as pdfParse from "pdf-parse";
import generateInterviewReport from "../services/ai.service.js";
import interviewReportModel from "../models/interviewReport.model.js";

export async function generateInterviewReportController(req,res) {

    
    if (!req.file) {
        return res.status(400).json({ 
            success: false, 
            message: "File upload failed. Ensure the key name is 'resume' and a file is attached." 
        });
    }
    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText();
    const {selfDescription,jobDescription} = req.body;

    const interviewReportByAI = await generateInterviewReport({
        resume : resumeContent.text,
        selfDescription,
        jobDescription
    })
    const interviewReport = await interviewReportModel.create({
        user : req.user.id,
        resume : resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAI
    });

    res.status(201).json({
        message:"Interview Report Generated Successfully",
        interviewReport
    })
}

/**
 * @description Controller to get interview report by InterviewId
 */

export async function generateInterviewReportById(req,res) {
    const {interviewId} = req.params;
    const interviewReport = await interviewReportModel.findOne({_id:interviewId,user:req.user.id});
    if(!interviewReport) {
        return res.status(404).json({
            message:"Interview report not found",
        })
    }

    res.status(200).json({
        message:"Interview report fetched Successfully",
        interviewReport
    })
    
}

export async function getAllInterviewReport(req,res) {
    const interviewReports = await interviewReportModel.find({user:req.user.id}).sort({createdAt : -1})
    .select("-resume -selfDescription -jobDescription -__v");

    if(!interviewReports) {
  return res.status(404).json({
            message:"Interview report not found",
        })
    }

    res.status(200).json({
        message:"Reports fetched Successfully",
        interviewReports
    })
    
}

