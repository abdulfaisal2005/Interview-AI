import axios from "axios";
import { access } from "fs";

const api = axios.create({
    baseURL:"http://localhost:3000",
    withCredentials:true
})

export const generateInterviewReport = async ({jobDescription,selfDescription,resumeFile,accessToken}) => {
    const formData = new FormData();
    formData.append("jobDescription",jobDescription)
    formData.append("selfDescription",selfDescription)
    formData.append("resume",resumeFile)

  try {
      const response = await api.post("/api/interview/",formData,{
        headers : {
            "Content-Type":"multipart/form-data",
            "Authorization" : `Bearer ${accessToken}`
        }
    })
  } catch (err) {
    throw  err;
  }
}

export const getInterviewReportById = async ({accessToken,interviewId}) => {
    try {
        const response = await api.get(`/api/interview/report/${interviewId}`,{
            headers:{
                "Authorization":`Bearer ${accessToken}`
            }
        })
        return response.data
    } catch(err) {
        throw  err;
    }
}

export const getAllInterviewReports = async ({accessToken}) => {
    try {
        const response = await api.get("/api/interview/",{
            headers:{
                "Authorization" : `Bearer ${accessToken}`
            }
        })

        return response.data
    } catch(err) {
        throw err;
    }
}