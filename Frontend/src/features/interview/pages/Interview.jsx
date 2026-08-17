import "../style/Interview.scss"
import { useState } from "react"

const Interview = () => {
    const [activeTab, setActiveTab] = useState("technical")
    const [expandedQuestion, setExpandedQuestion] = useState(null)

    // Sample data - replace with actual props/API data
    const interviewData = {
        matchScore: 92,
        technicalQuestions: [
            {
                question: 'Can you explain a time you had to optimize a slow-running SQL query?',
                intention: 'To gauge depth of knowledge in database performance and query optimization beyond basic syntax.',
                answer: 'Discuss identifying bottlenecks using EXPLAIN plans, creating indexes, avoiding SELECT *, and perhaps refactoring subqueries into CTEs or temporary tables.'
            },
            {
                question: 'How do you handle missing or inconsistent data when building an automated pipeline?',
                intention: 'To test the candidate\'s rigor regarding data quality and error handling in production pipelines.',
                answer: 'Describe a systematic approach: identifying the source, using Python/Pandas to impute or drop rows based on business logic, implementing logging, and setting up automated alerts.'
            }
        ],
        behavioralQuestions: [
            {
                question: 'Tell me about a time you presented complex data to a non-technical stakeholder.',
                intention: 'To assess communication skills and the ability to translate technical findings into business value.',
                answer: 'Use the STAR method; focus on how you simplified the narrative, emphasized the \'so what\' for the business, and visual aids you used.'
            },
            {
                question: 'Describe a project where your analysis directly changed a business decision.',
                intention: 'To confirm the candidate\'s impact-oriented mindset.',
                answer: 'Refer to the customer churn project or A/B testing examples, emphasizing the specific insight found and the subsequent action taken by the stakeholders.'
            }
        ],
        skillGaps: [
            {
                skill: 'Advanced Cloud Data Warehousing (Snowflake/BigQuery)',
                severity: 'medium'
            },
            {
                skill: 'Orchestration Tools (e.g., Apache Airflow)',
                severity: 'low'
            }
        ],
        preparationPlan: [
            {
                day: 1,
                focus: 'SQL Advanced Optimization',
                tasks: [
                    'Review Window functions, CTEs, and recursive queries',
                    'Practice query execution plan analysis'
                ]
            },
            {
                day: 2,
                focus: 'Python Data Engineering',
                tasks: [
                    'Review best practices for data cleaning automation',
                    'Practice handling real-world \'dirty\' datasets with Pandas'
                ]
            },
            {
                day: 3,
                focus: 'Business Acumen & Storytelling',
                tasks: [
                    'Prepare \'impact\' stories using the STAR method',
                    'Think of metrics for the target company\'s business model'
                ]
            },
            {
                day: 4,
                focus: 'Mock Interview',
                tasks: [
                    'Conduct a technical mock interview focusing on SQL and dashboarding logic',
                    'Refine responses to behavioral questions'
                ]
            }
        ]
    }

    const toggleQuestion = (index) => {
        setExpandedQuestion(expandedQuestion === index ? null : index)
    }

    const getSeverityClass = (severity) => {
        return `severity-${severity}`
    }

    return (
        <div className="interview">
            <div className="interview-wrapper">
                {/* Sidebar */}
                <aside className="sidebar">
                    <div className="match-score">
                        <div className="score-circle">
                            <span className="score-value">{interviewData.matchScore}%</span>
                        </div>
                        <p className="score-label">Match Score</p>
                    </div>

                    <nav className="sidebar-nav">
                        <button 
                            className={`nav-item ${activeTab === 'technical' ? 'active' : ''}`}
                            onClick={() => setActiveTab('technical')}
                        >
                            <span className="nav-icon">💻</span>
                            Technical Questions
                        </button>
                        <button 
                            className={`nav-item ${activeTab === 'behavioral' ? 'active' : ''}`}
                            onClick={() => setActiveTab('behavioral')}
                        >
                            <span className="nav-icon">🎤</span>
                            Behavioral Questions
                        </button>
                        <button 
                            className={`nav-item ${activeTab === 'roadmap' ? 'active' : ''}`}
                            onClick={() => setActiveTab('roadmap')}
                        >
                            <span className="nav-icon">🗺️</span>
                            Road Map
                        </button>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="main-content">
                    {/* Technical Questions */}
                    {activeTab === 'technical' && (
                        <div className="content-section">
                            <h2>💻 Technical Questions</h2>
                            <div className="questions-list">
                                {interviewData.technicalQuestions.map((q, idx) => (
                                    <div 
                                        key={idx} 
                                        className={`question-card ${expandedQuestion === idx ? 'expanded' : ''}`}
                                        onClick={() => toggleQuestion(idx)}
                                    >
                                        <div className="question-header">
                                            <h3>{q.question}</h3>
                                            <span className="expand-icon">{expandedQuestion === idx ? '▼' : '▶'}</span>
                                        </div>
                                        {expandedQuestion === idx && (
                                            <div className="question-details">
                                                <div className="detail-item">
                                                    <h4>🎯 Intention</h4>
                                                    <p>{q.intention}</p>
                                                </div>
                                                <div className="detail-item">
                                                    <h4>✅ Expected Answer</h4>
                                                    <p>{q.answer}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Behavioral Questions */}
                    {activeTab === 'behavioral' && (
                        <div className="content-section">
                            <h2>🎤 Behavioral Questions</h2>
                            <div className="questions-list">
                                {interviewData.behavioralQuestions.map((q, idx) => (
                                    <div 
                                        key={idx} 
                                        className={`question-card ${expandedQuestion === idx ? 'expanded' : ''}`}
                                        onClick={() => toggleQuestion(idx)}
                                    >
                                        <div className="question-header">
                                            <h3>{q.question}</h3>
                                            <span className="expand-icon">{expandedQuestion === idx ? '▼' : '▶'}</span>
                                        </div>
                                        {expandedQuestion === idx && (
                                            <div className="question-details">
                                                <div className="detail-item">
                                                    <h4>🎯 Intention</h4>
                                                    <p>{q.intention}</p>
                                                </div>
                                                <div className="detail-item">
                                                    <h4>✅ Expected Answer</h4>
                                                    <p>{q.answer}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Roadmap */}
                    {activeTab === 'roadmap' && (
                        <div className="content-section roadmap-section">
                            <h2>🗺️ Preparation Road Map</h2>
                            <div className="timeline">
                                {interviewData.preparationPlan.map((day, idx) => (
                                    <div key={idx} className="timeline-item">
                                        <div className="timeline-marker">
                                            <span className="day-number">Day {day.day}</span>
                                        </div>
                                        <div className="timeline-content">
                                            <h4>{day.focus}</h4>
                                            <ul className="tasks-list">
                                                {day.tasks.map((task, taskIdx) => (
                                                    <li key={taskIdx}>{task}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </main>

                {/* Right Sidebar - Skill Gaps */}
                <aside className="right-sidebar">
                    <div className="skill-gaps-container">
                        <h3>Skill Gaps</h3>
                        <div className="gaps-list">
                            {interviewData.skillGaps.map((gap, idx) => (
                                <span key={idx} className={`gap-badge ${getSeverityClass(gap.severity)}`}>
                                    {gap.skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    )
}

export default Interview;