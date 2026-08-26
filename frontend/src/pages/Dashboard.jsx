import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "../styles/theme.css";

function Dashboard() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [userName, setUserName] = useState("Student");

    const [hasResume, setHasResume] = useState(false);

    const [analysis, setAnalysis] = useState({

        resume_score: 0,

        ats_score: 0,

        placement_readiness: 0

    });

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            const id = localStorage.getItem("userId");

            setUserName(
                localStorage.getItem("userName") || "Student"
            );

            const response = await api.get(`/profile/${id}`);

            setHasResume(response.data.resume_uploaded);

            if (response.data.resume_uploaded) {

                setAnalysis({

                    resume_score: Number(
                        response.data.resume_score || 0
                    ),

                    ats_score: Number(
                        response.data.ats_score || 0
                    ),

                    placement_readiness: Number(
                        response.data.placement_readiness || 0
                    )

                });

            }

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    }

    function getPlacementStatus(score) {

        if (score >= 9)
            return {
                text: "Excellent",
                color: "#10B981"
            };

        if (score >= 7)
            return {
                text: "Good",
                color: "#2563EB"
            };

        if (score >= 5)
            return {
                text: "Average",
                color: "#F59E0B"
            };

        return {
            text: "Needs Improvement",
            color: "#EF4444"
        };

    }

    const modules = [

        {

            title: "Resume Analyzer",

            icon: "📄",

            description: "Analyze your resume using AI.",

            route: "/resume",

            color: "#2563EB"

        },

        {

            title: "Skill Gap",

            icon: "🎯",

            description: "Identify missing placement skills.",

            route: "/skill-gap",

            color: "#10B981"

        },

        {

            title: "AI Interview",

            icon: "🎤",

            description: "Practice technical interviews.",

            route: "/interview",

            color: "#8B5CF6"

        },

        {

            title: "Learning Roadmap",

            icon: "📚",

            description: "Personalized placement roadmap.",

            route: "/roadmap",

            color: "#F59E0B"

        },

        {

            title: "Developer Analytics",

            icon: "💻",

            description: "Analyze your GitHub profile.",

            route: "/developer",

            color: "#14B8A6"

        },

        {

            title: "Resume History",

            icon: "📂",

            description: "View previous resume reports.",

            route: "/history",

            color: "#6366F1"

        },

        {

            title: "My Profile",

            icon: "👤",

            description: "Manage your account.",

            route: "/profile",

            color: "#EC4899"

        }

    ];

    if (loading) {

        return (

            <div
                style={{
                    height: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "30px",
                    fontWeight: "bold"
                }}
            >

                Loading Dashboard...

            </div>

        );

    }

    return (

        <div className="page">

            <Sidebar />

            <div className="main">

                <Navbar />
                                {/* ===================================== */}
                {/* Hero Section */}
                {/* ===================================== */}

                <div
                    className="card"
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        background:
                            "linear-gradient(135deg,#2563EB,#7C3AED)",
                        color: "white",
                        borderRadius: "18px",
                        padding: "45px",
                        marginBottom: "35px",
                        gap: "40px",
                        flexWrap: "wrap"
                    }}
                >

                    <div style={{ flex: 1 }}>

                        <p
                            style={{
                                color: "#DBEAFE",
                                marginBottom: "10px",
                                fontSize: "15px",
                                letterSpacing: "1px"
                            }}
                        >
                            WELCOME BACK
                        </p>

                        <h1
                            style={{
                                fontSize: "38px",
                                marginBottom: "15px",
                                color: "white"
                            }}
                        >
                            Hello, {userName} 👋
                        </h1>

                        <p
                            style={{
                                color: "#E0E7FF",
                                fontSize: "17px",
                                lineHeight: "1.8",
                                maxWidth: "650px"
                            }}
                        >
                            Track your placement preparation, monitor your
                            resume performance, improve your GitHub profile,
                            practice interviews and become placement ready
                            with AI powered insights.
                        </p>

                    </div>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center"
                        }}
                    >

                        <img
                            src="/logo.png"
                            alt="PlaceMentor"
                            style={{
                                width: "130px",
                                height: "130px",
                                objectFit: "contain"
                            }}
                        />

                    </div>

                </div>

                {/* ===================================== */}
                {/* Dashboard Stats */}
                {/* ===================================== */}

                {hasResume && (

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(240px,1fr))",
                            gap: "22px",
                            marginBottom: "35px"
                        }}
                    >

                        <ScoreCard
                            title="Resume Score"
                            value={analysis.resume_score}
                            color="#2563EB"
                        />

                        <ScoreCard
                            title="ATS Score"
                            value={analysis.ats_score}
                            color="#10B981"
                        />

                        <ScoreCard
                            title="Placement Readiness"
                            value={analysis.placement_readiness}
                            color="#8B5CF6"
                        />

                    </div>

                )}

                {!hasResume && (

                    <div
                        className="card"
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: "25px",
                            marginBottom: "35px",
                            padding: "35px",
                            borderLeft: "6px solid #2563EB"
                        }}
                    >

                        <div>

                            <h2
                                style={{
                                    marginBottom: "12px"
                                }}
                            >
                                Upload Your Resume
                            </h2>

                            <p
                                style={{
                                    color: "#6B7280",
                                    maxWidth: "600px",
                                    lineHeight: "1.8"
                                }}
                            >
                                Upload your latest resume to unlock Resume
                                Analysis, ATS Score, Skill Gap Analysis,
                                AI Interview preparation and Placement
                                Readiness insights.
                            </p>

                        </div>

                        <button
                            className="primary-btn"
                            onClick={() => navigate("/resume")}
                        >
                            Upload Resume
                        </button>

                    </div>

                )}
                                {/* ===================================== */}
                {/* Main Dashboard Content */}
                {/* ===================================== */}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 1fr",
                        gap: "30px",
                        alignItems: "start"
                    }}
                >

                    {/* ===================================== */}
                    {/* Left Side */}
                    {/* ===================================== */}

                    <div>

                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "22px"
                            }}
                        >

                            <div>

                                <h2
                                    style={{
                                        color: "#111827",
                                        marginBottom: "6px"
                                    }}
                                >
                                    Quick Actions
                                </h2>

                                <p
                                    style={{
                                        color: "#6B7280"
                                    }}
                                >
                                    Access your placement preparation modules.
                                </p>

                            </div>

                        </div>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "repeat(auto-fit,minmax(260px,1fr))",
                                gap: "22px"
                            }}
                        >

                            {modules.map((module, index) => (

                                <FeatureCard
                                    key={index}
                                    title={module.title}
                                    icon={module.icon}
                                    desc={module.description}
                                    color={module.color}
                                    onClick={() => navigate(module.route)}
                                />

                            ))}

                        </div>

                    </div>

                    {/* ===================================== */}
                    {/* Right Side */}
                    {/* ===================================== */}

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "25px"
                        }}
                    >
                                                {/* ===================================== */}
                        {/* Placement Status */}
                        {/* ===================================== */}

                        <div
                            className="card"
                            style={{
                                padding: "30px"
                            }}
                        >

                            <h2
                                style={{
                                    marginBottom: "25px",
                                    color: "#111827"
                                }}
                            >
                                Placement Status
                            </h2>

                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    marginBottom: "25px"
                                }}
                            >

                                <div
                                    style={{
                                        width: "150px",
                                        height: "150px",
                                        borderRadius: "50%",
                                        background: `conic-gradient(
                                            ${
                                                getPlacementStatus(
                                                    analysis.placement_readiness
                                                ).color
                                            } ${analysis.placement_readiness * 36}deg,
                                            #E5E7EB 0deg
                                        )`,
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center"
                                    }}
                                >

                                    <div
                                        style={{
                                            width: "112px",
                                            height: "112px",
                                            borderRadius: "50%",
                                            background: "#fff",
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                            flexDirection: "column"
                                        }}
                                    >

                                        <span
                                            style={{
                                                fontSize: "32px",
                                                fontWeight: "700",
                                                color: "#111827"
                                            }}
                                        >
                                            {analysis.placement_readiness}
                                        </span>

                                        <span
                                            style={{
                                                fontSize: "13px",
                                                color: "#6B7280"
                                            }}
                                        >
                                            out of 10
                                        </span>

                                    </div>

                                </div>

                            </div>

                            <h3
                                style={{
                                    textAlign: "center",
                                    color:
                                        getPlacementStatus(
                                            analysis.placement_readiness
                                        ).color,
                                    marginBottom: "10px"
                                }}
                            >
                                {
                                    getPlacementStatus(
                                        analysis.placement_readiness
                                    ).text
                                }
                            </h3>

                            <p
                                style={{
                                    textAlign: "center",
                                    color: "#6B7280",
                                    lineHeight: "1.7"
                                }}
                            >
                                Your placement readiness is calculated from
                                your Resume Score, ATS Score and AI analysis.
                            </p>

                        </div>

                        {/* ===================================== */}
                        {/* Progress Tracker */}
                        {/* ===================================== */}

                        <div
                            className="card"
                            style={{
                                padding: "30px"
                            }}
                        >

                            <h2
                                style={{
                                    marginBottom: "20px",
                                    color: "#111827"
                                }}
                            >
                                Progress Tracker
                            </h2>

                            <ProgressItem
                                title="Resume Uploaded"
                                completed={hasResume}
                            />

                            <ProgressItem
                                title="Resume Analysis"
                                completed={hasResume}
                            />

                            <ProgressItem
                                title="GitHub Connected"
                                completed={true}
                            />

                            <ProgressItem
                                title="AI Interview"
                                completed={false}
                            />

                            <ProgressItem
                                title="Learning Roadmap"
                                completed={false}
                            />

                        </div>
                                                {/* ===================================== */}
                        {/* Recent Activity */}
                        {/* ===================================== */}

                        <div
                            className="card"
                            style={{
                                padding: "30px"
                            }}
                        >

                            <h2
                                style={{
                                    marginBottom: "20px",
                                    color: "#111827"
                                }}
                            >
                                Recent Activity
                            </h2>

                            <ActivityItem
                                icon="📄"
                                title="Resume Analyzer"
                                subtitle={
                                    hasResume
                                        ? "Resume analyzed successfully"
                                        : "Resume not uploaded yet"
                                }
                            />

                            <ActivityItem
                                icon="💻"
                                title="Developer Analytics"
                                subtitle="GitHub profile available"
                            />

                            <ActivityItem
                                icon="🎤"
                                title="AI Interview"
                                subtitle="Ready to start your first interview"
                            />

                        </div>

                        {/* ===================================== */}
                        {/* Daily Tip */}
                        {/* ===================================== */}

                        <div
                            className="card"
                            style={{
                                background:
                                    "linear-gradient(135deg,#2563EB,#7C3AED)",
                                color: "white",
                                padding: "30px"
                            }}
                        >

                            <h2
                                style={{
                                    color: "white",
                                    marginBottom: "18px"
                                }}
                            >
                                💡 Daily Tip
                            </h2>

                            <p
                                style={{
                                    color: "#E0E7FF",
                                    lineHeight: "1.9"
                                }}
                            >
                                Improve your placement readiness by solving
                                one coding problem, revising one core CS
                                subject, and contributing to one GitHub
                                project every day. Small daily improvements
                                lead to significant long-term progress.
                            </p>

                        </div>

                    </div>

                </div>

                {/* ===================================== */}
                {/* Footer */}
                {/* ===================================== */}

                <div
                    style={{
                        marginTop: "60px",
                        paddingTop: "25px",
                        borderTop: "1px solid #E5E7EB",
                        textAlign: "center",
                        color: "#6B7280",
                        fontSize: "14px"
                    }}
                >
                    © 2026 <b>PlaceMentor AI</b> • AI Powered Placement Preparation Platform
                </div>

            </div>

        </div>

    );

}
/* ===================================================== */
/* Score Card */
/* ===================================================== */

function ScoreCard({ title, value, color }) {

    const score = Number(value) || 0;

    return (

        <div
            className="card"
            style={{
                padding: "25px",
                borderTop: `5px solid ${color}`,
                transition: "0.3s",
                cursor: "pointer"
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                    "0 12px 24px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
            }}
        >

            <h3
                style={{
                    color: "#6B7280",
                    marginBottom: "15px"
                }}
            >
                {title}
            </h3>

            <h1
                style={{
                    color,
                    fontSize: "42px",
                    marginBottom: "18px"
                }}
            >
                {score.toFixed(1)}/10
            </h1>

            <div
                style={{
                    height: "10px",
                    background: "#E5E7EB",
                    borderRadius: "30px",
                    overflow: "hidden"
                }}
            >

                <div
                    style={{
                        width: `${score * 10}%`,
                        height: "100%",
                        background: color,
                        transition: "1s"
                    }}
                />

            </div>

        </div>

    );

}
/* ===================================================== */
/* Feature Card */
/* ===================================================== */

function FeatureCard({

    title,

    icon,

    desc,

    color,

    onClick

}) {

    return (

        <div
            className="card"
            onClick={onClick}
            style={{
                borderTop: `6px solid ${color}`,
                cursor: "pointer",
                transition: "0.3s",
                minHeight: "220px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                    "0 15px 30px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
            }}
        >

            <div>

                <div
                    style={{
                        fontSize: "40px",
                        marginBottom: "16px"
                    }}
                >
                    {icon}
                </div>

                <h3
                    style={{
                        marginBottom: "12px",
                        color: "#111827"
                    }}
                >
                    {title}
                </h3>

                <p
                    style={{
                        color: "#6B7280",
                        lineHeight: "1.8"
                    }}
                >
                    {desc}
                </p>

            </div>

            <button
                className="primary-btn"
                style={{
                    marginTop: "25px",
                    width: "100%"
                }}
            >
                Open Module
            </button>

        </div>

    );

}
/* ===================================================== */
/* Progress Item */
/* ===================================================== */

function ProgressItem({

    title,

    completed

}) {

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "18px"
            }}
        >

            <span>{title}</span>

            <span
                style={{
                    color: completed ? "#10B981" : "#EF4444",
                    fontWeight: "600"
                }}
            >
                {completed ? "Completed" : "Pending"}
            </span>

        </div>

    );

}
/* ===================================================== */
/* Activity Item */
/* ===================================================== */

function ActivityItem({

    icon,

    title,

    subtitle

}) {

    return (

        <div
            style={{
                display: "flex",
                gap: "15px",
                alignItems: "center",
                marginBottom: "18px"
            }}
        >

            <div
                style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "#EFF6FF",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "22px"
                }}
            >
                {icon}
            </div>

            <div>

                <h4
                    style={{
                        marginBottom: "4px",
                        color: "#111827"
                    }}
                >
                    {title}
                </h4>

                <p
                    style={{
                        color: "#6B7280",
                        fontSize: "14px"
                    }}
                >
                    {subtitle}
                </p>

            </div>

        </div>

    );

}
export default Dashboard;