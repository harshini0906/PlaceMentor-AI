import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/theme.css";
import api from "../services/api";

function DeveloperProfile() {
    const userId = localStorage.getItem("userId");

    const [github, setGithub] = useState("");
    const [leetcode, setLeetcode] = useState("");
    const [company, setCompany] = useState("");

    const [githubData, setGithubData] = useState(null);
    const [analysis, setAnalysis] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);

    useEffect(() => {
        loadDeveloperProfile();
    }, []);

    async function loadDeveloperProfile() {
        try {
            const res = await api.get(`/developer/${userId}`);

            if (res.data) {
                setGithub(res.data.github_username || "");
                setLeetcode(res.data.leetcode_username || "");
                setCompany(res.data.target_company || "");
                if (res.data.github_analysis) {

    setGithubData(
        res.data.github_analysis
    );

}

if (res.data.github_analysis) {

    setAnalysis({

        github_score:
            res.data.developer_score || 0,

        company_match: 0,

        strengths:
            res.data.github_analysis.strengths || [],

        weaknesses:
            res.data.github_analysis.weaknesses || [],

        missing_skills:
            res.data.github_analysis.missing_skills || [],

        roadmap:
            res.data.github_analysis.roadmap || [],

        interview_topics:
            res.data.github_analysis.interview_topics || []

    });

}
            }
        } catch (err) {
            console.log(err);
        }

        setLoading(false);
    }

    async function saveProfile() {
        if (!github.trim()) {
            alert("Please enter GitHub Username");
            return;
        }

        try {
            setSaving(true);

            await api.post("/developer/save", {
                user_id: Number(userId),
                github_username: github,
                leetcode_username: leetcode,
                target_company: company
            });

            alert("Developer Profile Saved Successfully");
        } catch (err) {
            console.log(err);
            alert("Unable to Save Profile");
        }

        setSaving(false);
    }

    async function analyzeDeveloper() {
        if (!github.trim()) {
            alert("Please Enter GitHub Username");
            return;
        }

        try {
            setAnalyzing(true);

            const response = await api.post("/developer/analyze", {
                github,
                leetcode,
                company
            });

            setGithubData(response.data.github);
            setAnalysis(response.data.analysis);
        } catch (err) {
            console.log(err);
            alert("Unable to Analyze Profile");
        }

        setAnalyzing(false);
    }

    if (loading) {
        return (
            <div className="page">
                <Sidebar />

                <div className="main">
                    <Navbar />

                    <div className="card">
                        <h2>Loading Developer Profile...</h2>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <Sidebar />

            <div className="main">
                <Navbar />

                {/* Hero Section */}

                <div
                    className="card"
                    style={{
                        background:
                            "linear-gradient(135deg,#2563EB,#7C3AED)",
                        color: "white",
                        marginBottom: "35px"
                    }}
                >
                    <h1 style={{ color: "white" }}>
                        👨‍💻 Developer Profile Analyzer
                    </h1>

                    <p
                        style={{
                            color: "#E0E7FF",
                            marginTop: "12px"
                        }}
                    >
                        Connect your GitHub and LeetCode profiles to receive
                        AI-powered placement insights and
                        company-specific recommendations.
                    </p>
                </div>

                {/* Developer Information */}

                <div className="card">
                    <h2>Developer Information</h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(300px,1fr))",
                            gap: "25px",
                            marginTop: "25px"
                        }}
                    >
                        <div>
                            <label>GitHub Username</label>

                            <input
                                className="input"
                                value={github}
                                onChange={(e) =>
                                    setGithub(e.target.value)
                                }
                                placeholder="GitHub Username"
                            />
                        </div>

                        <div>
                            <label>LeetCode Username</label>

                            <input
                                className="input"
                                value={leetcode}
                                onChange={(e) =>
                                    setLeetcode(e.target.value)
                                }
                                placeholder="LeetCode Username"
                            />
                        </div>

                        <div>
                            <label>Dream Company</label>

                            <input
                                className="input"
                                value={company}
                                onChange={(e) =>
                                    setCompany(e.target.value)
                                }
                                placeholder="Google, Microsoft..."
                            />
                        </div>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            gap: "20px",
                            marginTop: "30px"
                        }}
                    >
                        <button
                            className="primary-btn"
                            onClick={saveProfile}
                        >
                            {saving
                                ? "Saving..."
                                : "💾 Save Profile"}
                        </button>

                        <button
                            className="primary-btn"
                            onClick={analyzeDeveloper}
                        >
                            {analyzing
                                ? "Analyzing..."
                                : "🔍 Analyze Profile"}
                        </button>
                    </div>
                </div>
                                {/* =============================== */}
                {/* GitHub Profile Card */}
                {/* =============================== */}

                {githubData && (
                    <div
                        className="card"
                        style={{
                            marginTop: "35px"
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "30px",
                                alignItems: "center"
                            }}
                        >
                            <img
                                src={githubData.avatar}
                                alt="GitHub"
                                style={{
                                    width: "160px",
                                    height: "160px",
                                    borderRadius: "50%",
                                    objectFit: "cover",
                                    border: "5px solid #2563EB",
                                    boxShadow:
                                        "0 10px 25px rgba(0,0,0,0.15)"
                                }}
                            />

                            <div style={{ flex: 1 }}>
                                <h1
                                    style={{
                                        color: "#2563EB"
                                    }}
                                >
                                    {githubData.name || github}
                                </h1>

                                <p
                                    style={{
                                        color: "#6B7280",
                                        marginTop: "8px"
                                    }}
                                >
                                    {githubData.bio ||
                                        "No Bio Available"}
                                </p>

                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: "25px",
                                        marginTop: "20px"
                                    }}
                                >
                                    <div>
                                        <b>🏢 Company</b>
                                        <br />
                                        {githubData.company ||
                                            "Not Mentioned"}
                                    </div>

                                    <div>
                                        <b>📍 Location</b>
                                        <br />
                                        {githubData.location ||
                                            "Unknown"}
                                    </div>

                                    <div>
                                        <b>💻 Top Language</b>
                                        <br />
                                        {githubData.top_language ||
                                            "Unknown"}
                                    </div>
                                </div>

                                <a
                                    href={githubData.profile_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="primary-btn"
                                    style={{
                                        marginTop: "25px",
                                        display: "inline-block",
                                        textDecoration: "none"
                                    }}
                                >
                                    Open GitHub Profile →
                                </a>
                            </div>
                        </div>

                        {/* GitHub Statistics */}

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "repeat(auto-fit,minmax(170px,1fr))",
                                gap: "20px",
                                marginTop: "35px"
                            }}
                        >
                            <div className="card">
                                <h3>👥 Followers</h3>
                                <h1
                                    style={{
                                        color: "#2563EB"
                                    }}
                                >
                                    {githubData.followers}
                                </h1>
                            </div>

                            <div className="card">
                                <h3>➡ Following</h3>
                                <h1
                                    style={{
                                        color: "#10B981"
                                    }}
                                >
                                    {githubData.following}
                                </h1>
                            </div>

                            <div className="card">
                                <h3>📂 Repositories</h3>
                                <h1
                                    style={{
                                        color: "#7C3AED"
                                    }}
                                >
                                    {githubData.public_repos}
                                </h1>
                            </div>

                            <div className="card">
                                <h3>⭐ Stars</h3>
                                <h1
                                    style={{
                                        color: "#F59E0B"
                                    }}
                                >
                                    {githubData.total_stars}
                                </h1>
                            </div>

                            <div className="card">
                                <h3>🍴 Forks</h3>
                                <h1
                                    style={{
                                        color: "#EF4444"
                                    }}
                                >
                                    {githubData.total_forks}
                                </h1>
                            </div>

                            <div className="card">
                                <h3>👀 Watchers</h3>
                                <h1
                                    style={{
                                        color: "#14B8A6"
                                    }}
                                >
                                    {githubData.total_watchers}
                                </h1>
                            </div>
                        </div>
                    </div>
                )}
                {/* =============================== */}
{/* Top GitHub Repositories */}
{/* =============================== */}

{githubData && (

    <div
        className="card"
        style={{
            marginTop: "35px"
        }}
    >

        <h2
            style={{
                color: "#7C3AED",
                marginBottom: "25px"
            }}
        >
            📂 Top GitHub Repositories
        </h2>

        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
                gap: "25px"
            }}
        >

            {githubData.repositories?.length > 0 ? (

                githubData.repositories.map((repo, index) => (

                    <div
                        key={index}
                        className="card"
                        style={{
                            borderLeft: "6px solid #7C3AED",
                            transition: "0.3s",
                            cursor: "pointer"
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-6px)";
                            e.currentTarget.style.boxShadow =
                                "0 12px 25px rgba(0,0,0,0.12)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0px)";
                            e.currentTarget.style.boxShadow = "none";
                        }}
                    >

                        <h2 style={{ color: "#2563EB" }}>
                            {repo.name}
                        </h2>

                        <p
                            style={{
                                color: "#6B7280",
                                marginTop: "10px",
                                minHeight: "60px"
                            }}
                        >
                            {repo.description || "No description available."}
                        </p>

                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "12px",
                                marginTop: "18px"
                            }}
                        >

                            <span
                                style={{
                                    background: "#2563EB",
                                    color: "white",
                                    padding: "7px 14px",
                                    borderRadius: "20px"
                                }}
                            >
                                💻 {repo.language || "Unknown"}
                            </span>

                            <span
                                style={{
                                    background: "#F59E0B",
                                    color: "white",
                                    padding: "7px 14px",
                                    borderRadius: "20px"
                                }}
                            >
                                ⭐ {repo.stars}
                            </span>

                            <span
                                style={{
                                    background: "#10B981",
                                    color: "white",
                                    padding: "7px 14px",
                                    borderRadius: "20px"
                                }}
                            >
                                🍴 {repo.forks}
                            </span>

                            <span
                                style={{
                                    background: "#7C3AED",
                                    color: "white",
                                    padding: "7px 14px",
                                    borderRadius: "20px"
                                }}
                            >
                                👀 {repo.watchers}
                            </span>

                        </div>

                        <a
                            href={repo.url}
                            target="_blank"
                            rel="noreferrer"
                            className="primary-btn"
                            style={{
                                display: "inline-block",
                                marginTop: "22px",
                                textDecoration: "none"
                            }}
                        >
                            Open Repository →
                        </a>

                    </div>

                ))

            ) : (

                <h3>No repositories available.</h3>

            )}

        </div>

    </div>

)}

{/* Footer */}

<div
    style={{
        marginTop: "50px",
        textAlign: "center",
        color: "#6B7280",
        fontSize: "15px"
    }}
>

    © 2026 PlaceMentor AI • Developer Analytics

</div>

</div>

</div>

);

}

export default DeveloperProfile;