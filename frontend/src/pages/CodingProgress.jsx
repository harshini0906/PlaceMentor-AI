import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/theme.css";
import api from "../services/api";

function CodingProgress() {

    const userId = localStorage.getItem("userId");

    const [loading, setLoading] = useState(true);

    const [githubData, setGithubData] = useState(null);

    const [leetcodeData, setLeetcodeData] = useState(null);

    useEffect(() => {

        loadCodingData();

    }, []);

    async function loadCodingData() {

        try {

            const response = await api.get(`/developer/${userId}`);

            if (response.data.github_analysis) {

                setGithubData(response.data.github_analysis);

                if (response.data.github_analysis.leetcode) {

                    setLeetcodeData(
                        response.data.github_analysis.leetcode
                    );

                }

            }

        }

        catch (err) {

            console.log(err);

        }

        setLoading(false);

    }

    if (loading) {

        return (

            <div className="page">

                <Sidebar />

                <div className="main">

                    <Navbar />

                    <div
                        className="card"
                        style={{
                            textAlign: "center",
                            padding: "80px"
                        }}
                    >

                        <h1>

                            Loading Coding Progress...

                        </h1>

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

                {/* Hero */}

                <div

                    className="card"

                    style={{

                        background:
                            "linear-gradient(135deg,#2563EB,#7C3AED)",

                        color: "white",

                        marginBottom: "35px"

                    }}

                >

                    <h1
                        style={{
                            color: "white"
                        }}
                    >

                        👨‍💻 Coding Progress Dashboard

                    </h1>

                    <p
                        style={{
                            color: "#E0E7FF",
                            marginTop: "15px",
                            lineHeight: "1.8"
                        }}
                    >

                        Track your GitHub contributions,
                        LeetCode progress,
                        coding consistency,
                        and placement readiness.

                    </p>

                </div>

                {/* Overall Progress */}

                <div

                    className="card"

                    style={{
                        textAlign: "center",
                        marginBottom: "35px"
                    }}

                >

                    <h2>

                        Overall Coding Progress

                    </h2>

                    <div

                        style={{

                            width: "180px",

                            height: "180px",

                            margin: "30px auto",

                            borderRadius: "50%",

                            background:
                                "conic-gradient(#2563EB 270deg,#E5E7EB 0deg)",

                            display: "flex",

                            justifyContent: "center",

                            alignItems: "center"

                        }}

                    >

                        <div

                            style={{

                                width: "130px",

                                height: "130px",

                                borderRadius: "50%",

                                background: "white",

                                display: "flex",

                                justifyContent: "center",

                                alignItems: "center",

                                fontSize: "38px",

                                fontWeight: "bold",

                                color: "#2563EB"

                            }}

                        >

                            75%

                        </div>

                    </div>

                    <p
                        style={{
                            color: "#6B7280"
                        }}
                    >

                        Keep solving problems every day to improve.

                    </p>

                </div>

                {/* Statistics */}

                <div

                    style={{

                        display: "grid",

                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(230px,1fr))",

                        gap: "20px"

                    }}

                >

                    <StatCard

                        title="GitHub Repositories"

                        value={
                            githubData?.public_repos || 0
                        }

                        color="#2563EB"

                    />

                    <StatCard

                        title="GitHub Stars"

                        value={
                            githubData?.total_stars || 0
                        }

                        color="#10B981"

                    />

                    <StatCard

                        title="Followers"

                        value={
                            githubData?.followers || 0
                        }

                        color="#7C3AED"

                    />

                    <StatCard

                        title="Top Language"

                        value={
                            githubData?.top_language || "N/A"
                        }

                        color="#F59E0B"

                    />

                </div>
                                {/* ================================= */}
                {/* LeetCode Statistics */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px"
                    }}
                >

                    <h2
                        style={{
                            color: "#F59E0B"
                        }}
                    >
                        🟠 LeetCode Statistics
                    </h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(180px,1fr))",
                            gap: "20px",
                            marginTop: "25px"
                        }}
                    >

                        <StatCard
                            title="Total Solved"
                            value={leetcodeData?.total || 0}
                            color="#2563EB"
                        />

                        <StatCard
                            title="Easy"
                            value={leetcodeData?.easy || 0}
                            color="#10B981"
                        />

                        <StatCard
                            title="Medium"
                            value={leetcodeData?.medium || 0}
                            color="#F59E0B"
                        />

                        <StatCard
                            title="Hard"
                            value={leetcodeData?.hard || 0}
                            color="#EF4444"
                        />

                        <StatCard
                            title="Ranking"
                            value={leetcodeData?.ranking || "N/A"}
                            color="#7C3AED"
                        />

                        <StatCard
                            title="Reputation"
                            value={leetcodeData?.reputation || 0}
                            color="#14B8A6"
                        />

                    </div>

                </div>

                {/* ================================= */}
                {/* Daily Coding Goals */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px"
                    }}
                >

                    <h2
                        style={{
                            color: "#10B981"
                        }}
                    >
                        🎯 Daily Coding Goals
                    </h2>

                    <div
                        style={{
                            marginTop: "20px",
                            lineHeight: "2"
                        }}
                    >

                        <Goal text="Solve 2 LeetCode Problems" />

                        <Goal text="Push Code to GitHub" />

                        <Goal text="Study DSA for 1 Hour" />

                        <Goal text="Revise DBMS / OS / CN" />

                        <Goal text="Read One Technical Blog" />

                    </div>

                </div>

                {/* ================================= */}
                {/* Coding Streak */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px",
                        textAlign: "center"
                    }}
                >

                    <h2
                        style={{
                            color: "#2563EB"
                        }}
                    >
                        🔥 Coding Streak
                    </h2>

                    <h1
                        style={{
                            color: "#EF4444",
                            fontSize: "70px",
                            marginTop: "20px"
                        }}
                    >
                        15 Days
                    </h1>

                    <p
                        style={{
                            color: "#6B7280",
                            marginTop: "15px"
                        }}
                    >
                        Keep coding every day to maintain your streak.
                    </p>

                </div>

                {/* ================================= */}
                {/* Achievements */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px"
                    }}
                >

                    <h2
                        style={{
                            color: "#7C3AED"
                        }}
                    >
                        🏆 Achievements
                    </h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(250px,1fr))",
                            gap: "20px",
                            marginTop: "25px"
                        }}
                    >

                        <Achievement
                            title="100+ Problems Solved"
                            color="#2563EB"
                        />

                        <Achievement
                            title="50+ GitHub Commits"
                            color="#10B981"
                        />

                        <Achievement
                            title="Top Repository"
                            color="#7C3AED"
                        />

                        <Achievement
                            title="Contest Participant"
                            color="#F59E0B"
                        />

                    </div>

                </div>

                {/* ================================= */}
                {/* Language Progress */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px"
                    }}
                >

                    <h2
                        style={{
                            color: "#2563EB"
                        }}
                    >
                        💻 Programming Languages
                    </h2>

                    <LanguageBar
                        language="Java"
                        percent={90}
                        color="#2563EB"
                    />

                    <LanguageBar
                        language="Python"
                        percent={75}
                        color="#10B981"
                    />

                    <LanguageBar
                        language="JavaScript"
                        percent={70}
                        color="#F59E0B"
                    />

                    <LanguageBar
                        language="SQL"
                        percent={80}
                        color="#7C3AED"
                    />

                </div>
                                {/* ================================= */}
                {/* Weekly Progress */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px"
                    }}
                >

                    <h2
                        style={{
                            color: "#2563EB"
                        }}
                    >
                        📈 Weekly Progress
                    </h2>

                    <div
                        style={{
                            marginTop: "25px"
                        }}
                    >

                        <ProgressBar
                            label="Week 1"
                            value={80}
                            color="#2563EB"
                        />

                        <ProgressBar
                            label="Week 2"
                            value={70}
                            color="#10B981"
                        />

                        <ProgressBar
                            label="Week 3"
                            value={65}
                            color="#F59E0B"
                        />

                        <ProgressBar
                            label="Week 4"
                            value={85}
                            color="#7C3AED"
                        />

                    </div>

                </div>

                {/* ================================= */}
                {/* AI Recommendations */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px"
                    }}
                >

                    <h2
                        style={{
                            color: "#10B981"
                        }}
                    >
                        🤖 AI Coding Recommendations
                    </h2>

                    <ul
                        style={{
                            marginTop: "20px",
                            lineHeight: "2"
                        }}
                    >

                        <li>Solve at least 2 Medium problems daily.</li>

                        <li>Push code to GitHub every day.</li>

                        <li>Build one project every month.</li>

                        <li>Participate in weekly coding contests.</li>

                        <li>Improve SQL and System Design knowledge.</li>

                        <li>Contribute to open-source repositories.</li>

                    </ul>

                </div>

                {/* ================================= */}
                {/* Action Buttons */}
                {/* ================================= */}

                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "20px",
                        marginTop: "40px",
                        flexWrap: "wrap"
                    }}
                >

                    <button
                        className="primary-btn"
                        onClick={() =>
                            window.location.href = "/developer"
                        }
                    >
                        👨‍💻 Developer Profile
                    </button>

                    <button
                        className="primary-btn"
                        onClick={() =>
                            window.location.href = "/dashboard"
                        }
                    >
                        🏠 Dashboard
                    </button>

                </div>

                {/* Footer */}

                <div
                    style={{
                        marginTop: "50px",
                        textAlign: "center",
                        color: "#6B7280",
                        fontSize: "15px"
                    }}
                >

                    © 2026 PlaceMentor AI • Coding Progress Dashboard

                </div>

            </div>

        </div>

    );

}

/* ================================= */
/* Stat Card */
/* ================================= */

function StatCard({ title, value, color }) {

    return (

        <div
            className="card"
            style={{
                textAlign: "center"
            }}
        >

            <h3>{title}</h3>

            <h1
                style={{
                    color,
                    fontSize: "42px",
                    marginTop: "18px"
                }}
            >
                {value}
            </h1>

        </div>

    );

}

/* ================================= */
/* Goal */
/* ================================= */

function Goal({ text }) {

    return (

        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 0"
            }}
        >

            <input type="checkbox" />

            <span>{text}</span>

        </div>

    );

}

/* ================================= */
/* Achievement */
/* ================================= */

function Achievement({ title, color }) {

    return (

        <div
            className="card"
            style={{
                borderLeft: `6px solid ${color}`
            }}
        >

            <h3>{title}</h3>

            <p
                style={{
                    color,
                    marginTop: "15px"
                }}
            >
                Achievement Unlocked 🏆
            </p>

        </div>

    );

}

/* ================================= */
/* Language Bar */
/* ================================= */

function LanguageBar({ language, percent, color }) {

    return (

        <div
            style={{
                marginTop: "22px"
            }}
        >

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between"
                }}
            >

                <b>{language}</b>

                <b>{percent}%</b>

            </div>

            <div
                style={{
                    width: "100%",
                    height: "12px",
                    background: "#E5E7EB",
                    borderRadius: "20px",
                    overflow: "hidden",
                    marginTop: "10px"
                }}
            >

                <div
                    style={{
                        width: `${percent}%`,
                        height: "100%",
                        background: color
                    }}
                />

            </div>

        </div>

    );

}

/* ================================= */
/* Progress Bar */
/* ================================= */

function ProgressBar({ label, value, color }) {

    return (

        <div
            style={{
                marginTop: "20px"
            }}
        >

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between"
                }}
            >

                <span>{label}</span>

                <span>{value}%</span>

            </div>

            <div
                style={{
                    width: "100%",
                    height: "12px",
                    background: "#E5E7EB",
                    borderRadius: "20px",
                    overflow: "hidden",
                    marginTop: "8px"
                }}
            >

                <div
                    style={{
                        width: `${value}%`,
                        height: "100%",
                        background: color
                    }}
                />

            </div>

        </div>

    );

}

export default CodingProgress;