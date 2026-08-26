import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/theme.css";
import api from "../services/api";

function ResumeAnalysis() {

    const [analysis, setAnalysis] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const userId = localStorage.getItem("userId");

        api.get(`/resume/${userId}`)

            .then((res) => {

                setAnalysis(res.data.analysis);

            })

            .catch((err) => {

                console.log(err);

            })

            .finally(() => {

                setLoading(false);

            });

    }, []);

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

                        <h1>📄 Loading Resume Analysis...</h1>

                        <p
                            style={{
                                marginTop: "15px",
                                color: "#6B7280"
                            }}
                        >
                            Please wait while PlaceMentor AI loads your latest
                            resume analysis.
                        </p>

                    </div>

                </div>

            </div>

        );

    }

    if (!analysis) {

        return (

            <div className="page">

                <Sidebar />

                <div className="main">

                    <Navbar />

                    <div
                        className="card"
                        style={{
                            textAlign: "center",
                            padding: "70px"
                        }}
                    >

                        <h1>No Resume Found</h1>

                        <p
                            style={{
                                marginTop: "15px",
                                color: "#6B7280"
                            }}
                        >
                            Upload a resume first to receive AI-powered
                            analysis.

                        </p>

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

                {/* =============================== */}
                {/* Hero Section */}
                {/* =============================== */}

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
                        📄 Resume Analysis
                    </h1>

                    <p
                        style={{
                            color: "#E0E7FF",
                            marginTop: "12px"
                        }}
                    >
                        AI-powered ATS analysis of your latest uploaded resume.
                        Improve your resume score and placement readiness with
                        personalized recommendations.
                    </p>

                </div>

                {/* =============================== */}
                {/* Score Cards */}
                {/* =============================== */}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(260px,1fr))",
                        gap: "25px",
                        marginBottom: "35px"
                    }}
                >

                    <ScoreCard
                        title="Resume Score"
                        value={analysis.resume_score || 0}
                        color="#2563EB"
                    />

                    <ScoreCard
                        title="ATS Score"
                        value={analysis.ats_score || 0}
                        color="#10B981"
                    />

                    <ScoreCard
                        title="Placement Readiness"
                        value={analysis.placement_readiness || 0}
                        color="#F59E0B"
                    />

                </div>

                {/* =============================== */}
                {/* Strengths */}
                {/* =============================== */}
                <div className="card">

    <h2
        style={{
            color: "#10B981"
        }}
    >
        ✅ Strengths
    </h2>

    <ul
        style={{
            marginTop: "20px",
            lineHeight: "2"
        }}
    >

        {(analysis.strengths || []).map((item, index) => (

            <li key={index}>
                {item}
            </li>

        ))}

    </ul>

</div>

{/* =============================== */}
{/* Weaknesses */}
{/* =============================== */}

<div
    className="card"
    style={{
        marginTop: "30px"
    }}
>

    <h2
        style={{
            color: "#EF4444"
        }}
    >
        ⚠ Weaknesses
    </h2>

    <ul
        style={{
            marginTop: "20px",
            lineHeight: "2"
        }}
    >

        {(analysis.weaknesses || []).map((item, index) => (

            <li key={index}>
                {item}
            </li>

        ))}

    </ul>

</div>

{/* =============================== */}
{/* Missing Skills */}
{/* =============================== */}

<div
    className="card"
    style={{
        marginTop: "30px"
    }}
>

    <h2
        style={{
            color: "#2563EB"
        }}
    >
        📚 Missing Skills
    </h2>

    <div
        style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            marginTop: "20px"
        }}
    >

        {(analysis.missing_skills || []).map((skill, index) => (

            <span
                key={index}
                style={{
                    background: "#2563EB",
                    color: "white",
                    padding: "10px 18px",
                    borderRadius: "25px",
                    fontWeight: "bold"
                }}
            >
                {skill}
            </span>

        ))}

    </div>

</div>

{/* =============================== */}
{/* Recommended Jobs */}
{/* =============================== */}

<div
    style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",
        gap:"20px",
        marginTop:"20px"
    }}
>

{

analysis.recommended_jobs?.map((job,index)=>(

<div
    key={index}
    className="card"
    style={{
        borderLeft:"6px solid #7C3AED"
    }}
>

<h3>{job}</h3>

<p
style={{
marginTop:"10px",
color:"#6B7280"
}}
>
AI recommends preparing for this role based on your resume.
</p>

</div>

))

}

</div>

{/* =============================== */}
{/* AI Recommendations */}
{/* =============================== */}
<div
    className="card"
    style={{
        marginTop: "30px"
    }}
>

    <h2
        style={{
            color: "#F59E0B"
        }}
    >
        💡 AI Recommendations
    </h2>

    <ul
        style={{
            marginTop: "20px",
            lineHeight: "2"
        }}
    >

        {(analysis.recommendations || []).map((item, index) => (

            <li key={index}>
                {item}
            </li>

        ))}

    </ul>

</div>

{/* =============================== */}
{/* Resume Summary */}
{/* =============================== */}

<div
className="card"
style={{
background:"#F8FAFC",
borderLeft:"6px solid #2563EB",
marginTop:"30px"
}}
>

<h2
style={{
color:"#2563EB"
}}
>
🤖 AI Summary
</h2>

<p
style={{
marginTop:"18px",
lineHeight:"2",
fontSize:"17px"
}}
>
{analysis.summary}
</p>

</div>

<div
style={{
display:"flex",
justifyContent:"center",
gap:"20px",
marginTop:"40px",
flexWrap:"wrap"
}}
>

<button
className="primary-btn"
onClick={()=>window.location.href="/resume"}
>
Upload Another Resume
</button>

<button
className="primary-btn"
onClick={()=>window.location.href="/history"}
>
Resume History
</button>

<button
className="primary-btn"
onClick={()=>window.location.href="/dashboard"}
>
Dashboard
</button>

</div>

{/* =============================== */}
{/* Footer */}
{/* =============================== */}

<div
    style={{
        marginTop: "50px",
        textAlign: "center",
        color: "#6B7280",
        fontSize: "15px"
    }}
>
    © 2026 PlaceMentor AI • Resume Analysis
</div>

</div>

</div>

);

}
function ScoreCard({ title, value, color }) {

    const score = Number(value) || 0;

    const percentage = score * 10;

    return (

        <div
            className="card"
            style={{
                textAlign: "center",
                transition: ".3s",
                cursor: "pointer"
            }}
            onMouseEnter={(e)=>{
                e.currentTarget.style.transform="translateY(-8px)";
            }}
            onMouseLeave={(e)=>{
                e.currentTarget.style.transform="translateY(0px)";
            }}
        >

            <div
                style={{
                    width:120,
                    height:120,
                    margin:"auto",
                    borderRadius:"50%",
                    background:`conic-gradient(${color} ${percentage * 3.6}deg,#E5E7EB 0deg)`,
                    display:"flex",
                    justifyContent:"center",
                    alignItems:"center"
                }}
            >

                <div
                    style={{
                        width:90,
                        height:90,
                        borderRadius:"50%",
                        background:"white",
                        display:"flex",
                        justifyContent:"center",
                        alignItems:"center",
                        fontSize:"28px",
                        fontWeight:"bold",
                        color
                    }}
                >

                    {score}

                </div>

            </div>

            <h3
                style={{
                    marginTop:"20px"
                }}
            >
                {title}
            </h3>

        </div>

    );

}
export default ResumeAnalysis;