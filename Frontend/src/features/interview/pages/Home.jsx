import "../style/Home.scss"
import { useRef, useState } from "react"
import { useInterview } from "../hooks/useInterview.js"
import { useAuth } from "../../Authentication/hooks/useAuth.js"
import { useNavigate } from "react-router"

const Home = () => {
    const resumeInputRef = useRef();
    const [jobDescription,setJobDescription] = useState("");
    const [selfDescription,setSelfDescription] = useState("");
    const {loading,generateReport} = useInterview();
    const {accessToken} = useAuth();
    const navigate = useNavigate();
    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[0];
        const data = await generateReport({jobDescription,selfDescription,resumeFile,accessToken});
        navigate(`/interview/${data._id}`);
    }
 

    return (
        <main className="home">
            <div className="interview-container">
                <div className="header-section">
                    <h1>🎯 AI Resume Analyzer</h1>
                    <p className="subtitle">Prepare for your interview with AI-powered insights</p>
                </div>

                <div className="interview-input-group">
                    <div className="left">
                        <div className="input-for-Ai">
                            <label htmlFor="jobDescription">
                                <span className="label-icon">📋</span>
                                Job Description
                            </label>
                            <textarea
                                onChange={(e)=>{setJobDescription(e.target.value)}}
                                name="jobDescription" 
                                id="jobDescription" 
                                placeholder="Paste the job description here..."
                            ></textarea>
                        </div>
                    </div>

                    <div className="right">
                        <div className="input-for-Ai">
                            <p>
                                <span className="label-icon">📄</span>
                                Resume 
                                <small className="highlight">(Use Resume and self description for best results)</small>
                            </p>
                            <label className="file-label" htmlFor="resume">
                                {resumeFile ? `✓ ${resumeFile.name}` : "📁 Choose PDF Resume"}
                            </label>
                            <input 
                                hidden 
                                type="file" 
                                name="resume" 
                                id="resume" 
                                accept=".pdf"
                                ref={resumeInputRef}
                               
                            />
                        </div>

                        <div className="input-for-Ai">
                            <label htmlFor="selfDescription">
                                <span className="label-icon">👤</span>
                                Self Description
                            </label>
                            <textarea 
                                onChange={(e)=>{setSelfDescription(e.target.value)}}
                                name="selfDescription" 
                                id="selfDescription" 
                                placeholder="Describe yourself and your experience in detail..."
                            ></textarea>
                        </div>

                        <button className="button primary-button" onClick={handleGenerateReport}>
                            🚀 Generate Interview Report
                        </button>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Home;