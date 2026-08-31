import "../style/Interview.scss"
import { useEffect } from "react"
import { useInterview } from "../hooks/useInterview.js";
import { useParams, useNavigate } from "react-router";
import { useAuth } from "../../Authentication/hooks/useAuth.js";

const Interview = () => {
    const { report, getReportById, loading } = useInterview();
    const { interviewId } = useParams();
    const { accessToken } = useAuth();
    const navigate = useNavigate();

    // Auto-fetch report on reload if state is empty
    useEffect(() => {
        if (!report && interviewId && accessToken) {
            getReportById({ interviewId, accessToken });
        }
    }, [report, interviewId, accessToken, getReportById]);

    if (loading || !report) {
        return (
            <div className="interview-loading-container">
                <div className="loader-box">
                    <div className="loader-ring"></div>
                    <p className="loading-text">Fetching your tailored interview report...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="interview">
            <div className="interview-wrapper">
                <header className="interview-header">
                    <button className="back-btn" onClick={() => navigate("/")}>
                        <span>←</span>
                        New Analysis
                    </button>

                    <div className="title-block">
                        <p className="eyebrow">Interview readiness</p>
                        <h1>{report.title || "Your role match"}</h1>
                        <p>Simple feedback from your resume and job description.</p>
                    </div>

                    <div className="score-card">
                        <span>{report.matchScore || 0}%</span>
                        <p>Match score</p>
                    </div>
                </header>

                <main className="report-grid">
                    <section className="report-panel good-panel">
                        <div className="panel-heading">
                            <span className="panel-icon">✓</span>
                            <div>
                                <p>Good or better in</p>
                                <h2>Your strengths</h2>
                            </div>
                        </div>
                        <div className="insight-list">
                            {report.goodAt?.map((item, idx) => (
                                <article className="insight-card" key={idx}>
                                    <span className="item-number">{idx + 1}</span>
                                    <div>
                                        <h3>{item.skill}</h3>
                                        <p>{item.reason}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="report-panel practice-panel">
                        <div className="panel-heading">
                            <span className="panel-icon">!</span>
                            <div>
                                <p>Needs practice</p>
                                <h2>Focus areas</h2>
                            </div>
                        </div>
                        <div className="insight-list">
                            {report.needsPractice?.map((item, idx) => (
                                <article className="insight-card" key={idx}>
                                    <span className="item-number">{idx + 1}</span>
                                    <div>
                                        <h3>{item.skill}</h3>
                                        <p>{item.suggestion}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                </main>
            </div>
        </div>
    )
}

export default Interview;
