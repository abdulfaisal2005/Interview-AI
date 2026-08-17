import { generateInterviewReport,getInterviewReportById,getAllInterviewReports } from "../services/interview.api.js";
import { useContext } from "react";
import { InterviewContext } from "../interview.context.jsx";
import { generateInterviewReportById } from "../../../../../Backend/src/controllers/interview.controller";

export const useInterview = () => {
    const context = useContext(InterviewContext)
    if(!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const {loading,setLoading,report,setReports,reports,setReports} = context;

    const generateReport = async ({jobDescription,selfDescription,resumeFile,accessToken}) => {
        setLoading(true);
        try {
            const interviewReport = await generateInterviewReport({selfDescription,jobDescription,resumeFile,accessToken});
            setReport(Response.interviewReport);
        } catch(err) {

        } finally {
            setLoading(false);
        }
    }

    const getReportById = async ({interviewId,accessToken}) => {
        setLoading(true);
        try {
            const response = await generateInterviewReportById({interviewId,accessToken});
            setReport(response.interviewReport);
        } catch(err) {

        } finally {
            setLoading(false);
        }
    }

    const getAllReports = async ({accessToken}) => {
    setLoading(true);
    try {
        const response = await getAllInterviewReports({accessToken});
        setReports(response.interviewReports);
    } catch(err) {

    } finally {
        setLoading(false);
    }
}
 return {loading,report,reports,generateReport,getReportById,getAllReports};

}



