import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import upload from "../middleware/file.middleware.js";
import * as interviewController from "../controllers/interview.controller.js"

const interviewRouter = express.Router();


/**
 * @route POST/api/interview
 * @description generate new interview report on the basis of user's 
 * self description, resume , pdf and job description
 * @access private
 */
interviewRouter.post("/",authMiddleware,upload.single("resume"),interviewController.generateInterviewReportController);

interviewRouter.get("/report/:interviewId",authMiddleware,interviewController.generateInterviewReportById);

interviewRouter.get("/",authMiddleware,interviewController.getAllInterviewReport);

export default interviewRouter;
