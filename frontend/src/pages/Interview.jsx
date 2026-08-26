import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/theme.css";
import api from "../services/api";

function Interview() {

    const [interview, setInterview] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadInterview();

    }, []);

    async function loadInterview() {

        try {

            const userId = localStorage.getItem("userId");

            const response = await api.get(
                `/interview/${userId}`
            );

            setInterview(response.data);

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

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
                            padding: "80px",
                            textAlign: "center"
                        }}
                    >

                        <h1>
                            Loading AI Interview...
                        </h1>

                    </div>

                </div>

            </div>

        );

    }

    if (!interview) {

        return (

            <div className="page">

                <Sidebar />

                <div className="main">

                    <Navbar />

                    <div
                        className="card"
                        style={{
                            padding: "80px",
                            textAlign: "center"
                        }}
                    >

                        <h1>
                            Upload your resume first.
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

                        🎤 AI Mock Interview

                    </h1>

                    <p
                        style={{
                            color: "#E0E7FF",
                            marginTop: "15px",
                            lineHeight: "1.8"
                        }}
                    >

                        Personalized interview questions generated from
                        your latest uploaded resume.

                    </p>

                </div>

                {/* Statistics */}

                <div

                    style={{

                        display: "grid",

                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(220px,1fr))",

                        gap: "20px",

                        marginBottom: "35px"

                    }}

                >

                    <StatCard
    title="Questions"
    value={interview.total_questions}
    color="#2563EB"
/>

<StatCard
    title="Technical"
    value={interview.technical.length}
    color="#10B981"
/>

<StatCard
    title="HR"
    value={interview.hr.length}
    color="#F59E0B"
/>

<StatCard
    title="Resume Based"
    value="YES"
    color="#7C3AED"
/>

                </div>

                
                                {/* ================================= */}
                {/* Technical Questions */}
                {/* ================================= */}

                <div className="card">

                    <h2
                        style={{
                            color: "#2563EB",
                            marginBottom: "25px"
                        }}
                    >
                        💻 Technical Questions
                    </h2>

                    {

                        interview.technical.map((question, index) => (

                            <QuestionCard

                                key={index}

                                number={index + 1}

                                question={question}

                                color="#2563EB"

                            />

                        ))

                    }

                </div>

                {/* ================================= */}
                {/* Project Questions */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px"
                    }}
                >

                    <h2
                        style={{
                            color: "#10B981",
                            marginBottom: "25px"
                        }}
                    >
                        🚀 Project Questions
                    </h2>

                    {

                        interview.projects.map((question, index) => (

                            <QuestionCard

                                key={index}

                                number={index + 1}

                                question={question}

                                color="#10B981"

                            />

                        ))

                    }

                </div>

                {/* ================================= */}
                {/* Programming Questions */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px"
                    }}
                >

                    <h2
                        style={{
                            color: "#F59E0B",
                            marginBottom: "25px"
                        }}
                    >
                        👨‍💻 Programming Questions
                    </h2>

                    {

                        interview.programming.map((question, index) => (

                            <QuestionCard

                                key={index}

                                number={index + 1}

                                question={question}

                                color="#F59E0B"

                            />

                        ))

                    }

                </div>

                {/* ================================= */}
                {/* HR Questions */}
                {/* ================================= */}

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
                        🤝 HR Questions
                    </h2>

                    {

                        interview.hr.map((question, index) => (

                            <QuestionCard

                                key={index}

                                number={index + 1}

                                question={question}

                                color="#7C3AED"

                            />

                        ))

                    }

                </div>

                {/* ================================= */}
                {/* Resume Skills */}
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
                        🎯 Resume Skills
                    </h2>

                    <div

                        style={{

                            display: "flex",

                            flexWrap: "wrap",

                            gap: "15px",

                            marginTop: "25px"

                        }}

                    >

                        {

                            interview.skills.map((skill, index) => (

                                <span

                                    key={index}

                                    style={{

                                        background: "#2563EB",

                                        color: "white",

                                        padding: "10px 18px",

                                        borderRadius: "30px",

                                        fontWeight: "bold"

                                    }}

                                >

                                    {skill}

                                </span>

                            ))

                        }

                    </div>

                </div>

                {/* ================================= */}
                {/* AI Interview Tips */}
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
                        💡 AI Interview Tips
                    </h2>

                    <ul
                        style={{
                            marginTop: "20px",
                            lineHeight: "2"
                        }}
                    >

                        {

                            interview.tips.map((tip, index) => (

                                <li key={index}>

                                    {tip}

                                </li>

                            ))

                        }

                    </ul>

                </div>

                {/* ================================= */}
                {/* Footer */}
                {/* ================================= */}

                <div

                    style={{

                        marginTop: "45px",

                        textAlign: "center",

                        color: "#6B7280"

                    }}

                >

                    © 2026 PlaceMentor AI • AI Interview Assistant

                </div>

            </div>

        </div>

    );

}
/* ======================================== */
/* Statistics Card */
/* ======================================== */

function StatCard({ title, value, color }) {

    return (

        <div
            className="card"
            style={{
                textAlign: "center",
                borderTop: `6px solid ${color}`
            }}
        >

            <h3
                style={{
                    color: "#6B7280"
                }}
            >
                {title}
            </h3>

            <h1
                style={{
                    marginTop: "18px",
                    fontSize: "42px",
                    color: color,
                    fontWeight: "bold"
                }}
            >
                {value}
            </h1>

        </div>

    );

}


/* ======================================== */
/* Question Card */
/* ======================================== */

function QuestionCard({

    number,

    question,

    color

}) {

    return (

        <div
            style={{
                marginBottom: "18px",
                padding: "18px",
                borderLeft: `6px solid ${color}`,
                background: "#F9FAFB",
                borderRadius: "12px",
                transition: ".3s"
            }}
            onMouseEnter={(e) => {

                e.currentTarget.style.transform =
                    "translateY(-3px)";

                e.currentTarget.style.boxShadow =
                    "0 10px 20px rgba(0,0,0,.08)";

            }}
            onMouseLeave={(e) => {

                e.currentTarget.style.transform =
                    "translateY(0px)";

                e.currentTarget.style.boxShadow =
                    "none";

            }}
        >

            <div
                style={{
                    display: "flex",
                    gap: "15px",
                    alignItems: "flex-start"
                }}
            >

                <div
                    style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        background: color,
                        color: "white",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontWeight: "bold",
                        flexShrink: 0
                    }}
                >

                    {number}

                </div>

                <div>

                    <p
                        style={{
                            fontSize: "17px",
                            lineHeight: "1.8",
                            color: "#374151"
                        }}
                    >

                        {question}

                    </p>

                </div>

            </div>

        </div>

    );

}

export default Interview;