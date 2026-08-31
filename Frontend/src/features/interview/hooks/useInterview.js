import { generateInterviewReport,getInterviewReportById,getAllInterviewReports } from "../services/interview.api.js";
import { useContext } from "react";
import { InterviewContext } from "../interview.context.jsx";

export const useInterview = () => {
    const context = useContext(InterviewContext)
    // if(!context) {
    //     throw new Error("useInterview must be used within an InterviewProvider");
    // }

    const {loading,setLoading,report,setReport,reports,setReports} = context;

    const generateReport = async ({jobDescription,selfDescription,resumeFile,accessToken}) => {
        setLoading(true);
        let response = null;
        try {
             response = await generateInterviewReport({selfDescription,jobDescription,resumeFile,accessToken});
             if (response && response.interviewReport) {
            setReport(response.interviewReport);
            return response.interviewReport; // Return on success
        } else {
            console.error("API structure mismatch. Received:", response);
            return null;
        }
        } catch(err) {

        } finally {
            setLoading(false);
        }
       
    }

    const getReportById = async ({interviewId,accessToken}) => {
        setLoading(true);
        let response = null;
        try {
             response = await getInterviewReportById({interviewId,accessToken});
            setReport(response.interviewReport);
        } catch(err) {
            console.error("Error fetching report:", err);
        } finally {
            setLoading(false);
        }
        return response ? response.interviewReport : null;
    }

    const getAllReports = async ({accessToken}) => {
    setLoading(true);
    let response;
    try {
         response = await getAllInterviewReports({accessToken});
        setReports(response.interviewReports);
    } catch(err) {

    } finally {
        setLoading(false);
    }
    return response.interviewReports
}
 return {loading,report,reports,generateReport,getReportById,getAllReports};

}



