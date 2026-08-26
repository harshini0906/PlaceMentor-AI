import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/theme.css";
import api from "../services/api";

function Profile() {

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        resume: "No Resume Uploaded",
        resume_score: 0,
        ats_score: 0,
        placement_readiness: 0,
        github_username: "",
        leetcode_username: "",
        target_company: ""
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {

        try {

            const userId = localStorage.getItem("userId");

            const response = await api.get(`/profile/${userId}`);

            setProfile({

                ...response.data,

                resume_score:
                    response.data.resume_score === "N/A"
                        ? 0
                        : Number(response.data.resume_score),

                ats_score:
                    response.data.ats_score === "N/A"
                        ? 0
                        : Number(response.data.ats_score),

                placement_readiness:
                    response.data.placement_readiness === "N/A"
                        ? 0
                        : Number(response.data.placement_readiness)

            });

        }

        catch (err) {

            console.log(err);
            alert("Unable to load profile.");

        }

        finally {

            setLoading(false);

        }

    };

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
                        <h2>Loading Profile...</h2>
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
                        background: "linear-gradient(135deg,#2563EB,#7C3AED)",
                        color: "white",
                        padding: "35px",
                        marginBottom: "35px"
                    }}
                >

                    <h1 style={{ color: "white" }}>
                        👤 My Profile
                    </h1>

                    <p
                        style={{
                            color: "#E0E7FF",
                            marginTop: "10px"
                        }}
                    >
                        View your resume performance, coding profile and placement readiness.
                    </p>

                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(330px,1fr))",
                        gap: "25px"
                    }}
                >

                    {/* Personal */}

                    <div className="card">

                        <h2>👤 Personal Details</h2>

                        <hr />

                        <p style={{ marginTop: "18px" }}>
                            <b>Name :</b> {profile.name}
                        </p>

                        <p>
                            <b>Email :</b> {profile.email}
                        </p>

                        <p>
                            <b>Resume :</b> {profile.resume}
                        </p>

                    </div>

                    {/* Resume */}

                    <div className="card">

                        <h2>📄 Resume Performance</h2>

                        <hr />

                        <Score
                            title="Resume Score"
                            value={profile.resume_score}
                            color="#2563EB"
                        />

                        <Score
                            title="ATS Score"
                            value={profile.ats_score}
                            color="#10B981"
                        />

                        <Score
                            title="Placement Readiness"
                            value={profile.placement_readiness}
                            color="#7C3AED"
                        />

                    </div>

                    {/* Developer */}

                    <div className="card">

                        <h2>💻 Developer Profile</h2>

                        <hr />

                        <p style={{ marginTop: "18px" }}>
                            <b>GitHub :</b>{" "}
                            {profile.github_username || "Not Added"}
                        </p>

                        <p>
                            <b>LeetCode :</b>{" "}
                            {profile.leetcode_username || "Not Added"}
                        </p>

                        <p>
                            <b>Dream Company :</b>{" "}
                            {profile.target_company || "Not Selected"}
                        </p>

                    </div>

                </div>

                {/* Account Information */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px"
                    }}
                >

                    <h2 style={{ color: "#7C3AED" }}>
                        ℹ️ Account Information
                    </h2>

                    <div
                        style={{
                            marginTop: "20px",
                            lineHeight: "2"
                        }}
                    >

                        <p>
                            <b>User ID :</b> {localStorage.getItem("userId")}
                        </p>

                        <p>
                            <b>Status :</b> Active ✅
                        </p>

                        <p>
                            <b>Platform :</b> PlaceMentor AI
                        </p>

                    </div>

                </div>

                {/* Logout */}

                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        marginTop: "35px"
                    }}
                >

                    <button
                        className="primary-btn"
                        style={{
                            background: "#EF4444"
                        }}
                        onClick={() => {

                            localStorage.clear();
                            window.location.href = "/";

                        }}
                    >
                        🚪 Logout
                    </button>

                </div>

                {/* Footer */}

                <div
                    style={{
                        marginTop: "45px",
                        textAlign: "center",
                        color: "#6B7280"
                    }}
                >
                    © 2026 PlaceMentor AI • User Profile
                </div>

            </div>

        </div>

    );

}

/* ===================================== */

function Score({ title, value, color }) {

    const score = Number(value) || 0;

    return (

        <div style={{ marginTop: "25px" }}>

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px"
                }}
            >

                <h3>{title}</h3>

                <span
                    style={{
                        color,
                        fontWeight: "bold",
                        fontSize: "18px"
                    }}
                >
                    {score.toFixed(1)}/10
                </span>

            </div>

            <div
                style={{
                    width: "100%",
                    height: "14px",
                    background: "#E5E7EB",
                    borderRadius: "30px",
                    overflow: "hidden"
                }}
            >

                <div
                    style={{
                        width: `${Math.min(score * 10, 100)}%`,
                        height: "100%",
                        background: color,
                        transition: "1s"
                    }}
                />

            </div>

        </div>

    );

}

export default Profile;