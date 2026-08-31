import "../style/Home.scss"
import { useRef, useState, useEffect } from "react"
import { useInterview } from "../hooks/useInterview.js";
import { useAuth } from "../../Authentication/hooks/useAuth.js"
import { useNavigate } from "react-router"

const Home = () => {
    const resumeInputRef = useRef();
    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");
    const [resumeFile, setResumeFile] = useState(null);
    const [errorState, setErrorState] = useState("");
    const [dragActive, setDragActive] = useState(false);
    const { loading, generateReport } = useInterview();
    const { accessToken } = useAuth();
    const navigate = useNavigate();

    const handleGenerateReport = async () => {
        const file = resumeInputRef.current?.files[0] || resumeFile;

        if (!jobDescription || !selfDescription) {
            setErrorState("Please fill out both the Job Description and Self Description.");
            return;
        }

        if (!file) {
            setErrorState("Please upload your resume PDF.");
            return;
        }

        setErrorState("");
        const data = await generateReport({ jobDescription, selfDescription, resumeFile: file, accessToken });

        if (data && data._id) {
            navigate(`/interview/${data._id}`);
        } else {
            setErrorState("Could not generate report. Please check details and try again.");
        }
    }

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(e.type === "dragenter" || e.type === "dragover");
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (!e.dataTransfer.files?.[0]) return;

        const file = e.dataTransfer.files[0];
        if (file.type !== "application/pdf") {
            setErrorState("Only PDF format is supported for resume upload.");
            return;
        }

        setResumeFile(file);
        if (resumeInputRef.current) {
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(file);
            resumeInputRef.current.files = dataTransfer.files;
        }
        setErrorState("");
    };

    const removeFile = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setResumeFile(null);
        if (resumeInputRef.current) resumeInputRef.current.value = "";
    };

    if (loading) return <LoadingScreen />;

    return (
        <main className="home">
            <div className="glow-orb glow-orb-1"></div>
            <div className="glow-orb glow-orb-2"></div>

            <div className="home-shell">
                <header className="header-section">
                    <h1>AI Resume Analyzer</h1>
                    <p className="subtitle">See what you are good at and what needs more practice</p>
                </header>

                {errorState && (
                    <div className="error-alert">
                        <span className="error-icon">!</span>
                        <span className="error-content">{errorState}</span>
                        <button className="error-close-btn" onClick={() => setErrorState("")}>×</button>
                    </div>
                )}

                <section className="interview-input-group">
                    <div className="left">
                        <div className="input-for-Ai">
                            <label htmlFor="jobDescription">
                                <span className="label-icon">📋</span>
                                Job Description
                            </label>
                            <textarea
                                id="jobDescription"
                                name="jobDescription"
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                placeholder="Paste the job requirements, responsibilities, or complete description here..."
                            />
                        </div>
                    </div>

                    <div className="right">
                        <div className="input-for-Ai resume-field">
                            <p className="field-label-text">
                                <span className="label-icon">📄</span>
                                Resume
                                <span className="highlight-hint">Required PDF</span>
                            </p>

                            <div
                                className={`drag-drop-zone ${dragActive ? "drag-active" : ""} ${resumeFile ? "file-loaded" : ""}`}
                                onDragEnter={handleDrag}
                                onDragOver={handleDrag}
                                onDragLeave={handleDrag}
                                onDrop={handleDrop}
                            >
                                <input
                                    hidden
                                    type="file"
                                    name="resume"
                                    id="resume"
                                    accept=".pdf"
                                    ref={resumeInputRef}
                                    onChange={(e) => {
                                        if (e.target.files[0]) {
                                            setResumeFile(e.target.files[0]);
                                            setErrorState("");
                                        }
                                    }}
                                />

                                {!resumeFile ? (
                                    <label htmlFor="resume" className="dropzone-label">
                                        <span className="upload-icon">📁</span>
                                        <span className="drop-text">
                                            Drag & drop your PDF, or <span className="browse-link">browse</span>
                                        </span>
                                        <span className="file-format-limit">PDF format only</span>
                                    </label>
                                ) : (
                                    <div className="file-preview-card">
                                        <span className="pdf-badge-icon">📄</span>
                                        <div className="file-info">
                                            <span className="file-name">{resumeFile.name}</span>
                                            <span className="file-size">{(resumeFile.size / 1024).toFixed(1)} KB</span>
                                        </div>
                                        <button className="remove-file-btn" onClick={removeFile}>✕</button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="input-for-Ai self-field">
                            <label htmlFor="selfDescription">
                                <span className="label-icon">👤</span>
                                Self Description
                            </label>
                            <textarea
                                id="selfDescription"
                                name="selfDescription"
                                value={selfDescription}
                                onChange={(e) => setSelfDescription(e.target.value)}
                                placeholder="Introduce yourself, your key tech stack, years of experience, and achievements..."
                            />
                        </div>

                        <button className="generate-report-btn" onClick={handleGenerateReport}>
                            Generate Interview Report
                        </button>
                    </div>
                </section>
            </div>
        </main>
    );
}

const LoadingScreen = () => {
    const [step, setStep] = useState(0);
    const steps = [
        "Analyzing your resume structure and wording...",
        "Evaluating details against the job requirements...",
        "Finding your strongest interview-ready skills...",
        "Spotting the areas that need more practice...",
        "Building your simple readiness summary..."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setStep((prev) => (prev + 1) % steps.length);
        }, 2800);
        return () => clearInterval(interval);
    }, []);

    return (
        <main className="home loading-view">
            <div className="loading-card">
                <div className="spinner-wrapper">
                    <div className="spinner-outer"></div>
                    <div className="spinner-inner"></div>
                    <div className="ai-icon-core">AI</div>
                </div>
                <h2>Preparing Your Interview Analysis</h2>
                <div className="loader-progress">
                    <div className="loader-progress-fill" style={{ width: `${((step + 1) / steps.length) * 100}%` }}></div>
                </div>
                <p className="loading-status-text">{steps[step]}</p>
                <div className="loading-sub">This may take up to a minute. Please don't close the window.</div>
            </div>
        </main>
    );
};

export default Home;
