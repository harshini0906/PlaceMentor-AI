import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/theme.css";

function SkillGap() {

    const skills = [

        {
            name: "Java",
            current: 85,
            target: 95,
            color: "#2563EB"
        },

        {
            name: "Python",
            current: 75,
            target: 90,
            color: "#10B981"
        },

        {
            name: "DSA",
            current: 60,
            target: 95,
            color: "#F59E0B"
        },

        {
            name: "DBMS",
            current: 70,
            target: 90,
            color: "#7C3AED"
        },

        {
            name: "Operating Systems",
            current: 65,
            target: 90,
            color: "#EF4444"
        },

        {
            name: "Computer Networks",
            current: 60,
            target: 90,
            color: "#14B8A6"
        },

        {
            name: "SQL",
            current: 80,
            target: 95,
            color: "#EC4899"
        },

        {
            name: "Git & GitHub",
            current: 70,
            target: 90,
            color: "#6366F1"
        }

    ];

    const missingSkills = [

        "Dynamic Programming",

        "System Design",

        "REST API",

        "Docker",

        "AWS",

        "Linux",

        "React",

        "Spring Boot"

    ];

    const [selectedSkill, setSelectedSkill] = useState("DSA");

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

                    <h1 style={{ color: "white" }}>

                        🎯 Skill Gap Analysis

                    </h1>

                    <p

                        style={{

                            color: "#E0E7FF",

                            marginTop: "15px",

                            lineHeight: "1.8"

                        }}

                    >

                        Compare your current skills with industry
                        expectations and receive an AI-powered
                        improvement roadmap.

                    </p>

                </div>

                {/* Overall Score */}

                <div

                    className="card"

                    style={{

                        textAlign: "center",

                        marginBottom: "35px"

                    }}

                >

                    <h2>

                        Overall Skill Readiness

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

                        Keep improving your technical skills to
                        achieve placement readiness.

                    </p>

                </div>

                {/* Skill Progress */}

                <h2
                    style={{
                        color: "#2563EB",
                        marginBottom: "25px"
                    }}
                >

                    📈 Current Skill Progress

                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(320px,1fr))",
                        gap: "25px"
                    }}
                >

                    {

                        skills.map((skill) => (

                            <SkillCard

                                key={skill.name}

                                skill={skill}

                                selected={selectedSkill === skill.name}

                                onClick={() =>
                                    setSelectedSkill(skill.name)
                                }

                            />

                        ))

                    }

                </div>
                                {/* ================================= */}
                {/* Missing Skills */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "40px"
                    }}
                >

                    <h2
                        style={{
                            color: "#EF4444"
                        }}
                    >
                        ❌ Missing Skills
                    </h2>

                    <p
                        style={{
                            color: "#6B7280",
                            marginTop: "10px"
                        }}
                    >
                        These are the most important skills you should learn
                        to become placement ready.
                    </p>

                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "15px",
                            marginTop: "25px"
                        }}
                    >

                        {missingSkills.map((skill) => (

                            <span
                                key={skill}
                                style={{
                                    background: "#EF4444",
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

                {/* ================================= */}
                {/* AI Recommendation */}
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
                        🤖 AI Recommendations
                    </h2>

                    <ul
                        style={{
                            marginTop: "20px",
                            lineHeight: "2"
                        }}
                    >

                        <li>Practice at least 2 LeetCode problems every day.</li>

                        <li>Complete one full-stack project using React and FastAPI.</li>

                        <li>Improve your GitHub profile with quality repositories.</li>

                        <li>Revise DBMS, Operating Systems and Computer Networks.</li>

                        <li>Learn Docker and basic AWS deployment.</li>

                        <li>Build REST APIs using Flask or FastAPI.</li>

                    </ul>

                </div>

                {/* ================================= */}
                {/* Learning Resources */}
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
                        📚 Recommended Learning Resources
                    </h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(260px,1fr))",
                            gap: "20px",
                            marginTop: "25px"
                        }}
                    >

                        <LearningCard
                            title="LeetCode"
                            description="Daily coding practice"
                            color="#F59E0B"
                        />

                        <LearningCard
                            title="GeeksforGeeks"
                            description="DSA + Core Subjects"
                            color="#10B981"
                        />

                        <LearningCard
                            title="YouTube"
                            description="System Design & Projects"
                            color="#EF4444"
                        />

                        <LearningCard
                            title="Coursera"
                            description="Industry Certifications"
                            color="#2563EB"
                        />

                    </div>

                </div>

                {/* ================================= */}
                {/* Target Skills */}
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
                        🎯 Target Skills For Placements
                    </h2>

                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "15px",
                            marginTop: "20px"
                        }}
                    >

                        {[
                            "Java",
                            "Python",
                            "React",
                            "FastAPI",
                            "Git",
                            "Docker",
                            "SQL",
                            "MongoDB",
                            "Spring Boot",
                            "REST API",
                            "AWS",
                            "System Design"
                        ].map((skill) => (

                            <span
                                key={skill}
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

                {/* ================================= */}
                {/* Statistics */}
                {/* ================================= */}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(220px,1fr))",
                        gap: "20px",
                        marginTop: "35px"
                    }}
                >

                    <ProgressCard
                        title="Completed"
                        value="8"
                        color="#10B981"
                    />

                    <ProgressCard
                        title="Remaining"
                        value="12"
                        color="#EF4444"
                    />

                    <ProgressCard
                        title="Progress"
                        value="75%"
                        color="#2563EB"
                    />

                    <ProgressCard
                        title="Goal"
                        value="100%"
                        color="#7C3AED"
                    />

                </div>
                                {/* ================================= */}
                {/* 4 Week Learning Roadmap */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "40px"
                    }}
                >

                    <h2
                        style={{
                            color: "#2563EB"
                        }}
                    >
                        📅 4 Week AI Learning Roadmap
                    </h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(260px,1fr))",
                            gap: "20px",
                            marginTop: "25px"
                        }}
                    >

                        <RoadmapCard
                            week="Week 1"
                            task="Arrays, Strings, Java Revision and SQL"
                        />

                        <RoadmapCard
                            week="Week 2"
                            task="Trees, Graphs, DBMS and Operating Systems"
                        />

                        <RoadmapCard
                            week="Week 3"
                            task="Dynamic Programming, REST API and GitHub Projects"
                        />

                        <RoadmapCard
                            week="Week 4"
                            task="Mock Interviews, Resume Improvement and Company Preparation"
                        />

                    </div>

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
                            window.location.href = "/roadmap"
                        }
                    >
                        📚 Open Learning Roadmap
                    </button>

                    <button
                        className="primary-btn"
                        onClick={() =>
                            window.location.href = "/company"
                        }
                    >
                        🏢 Company Preparation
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

                    © 2026 PlaceMentor AI • Skill Gap Analysis

                </div>

            </div>

        </div>

    );

}

/* ================================= */
/* Skill Card */
/* ================================= */

function SkillCard({

    skill,

    selected,

    onClick

}) {

    return (

        <div
            className="card"
            onClick={onClick}
            style={{
                cursor: "pointer",
                borderTop: `6px solid ${skill.color}`,
                transform: selected ? "scale(1.03)" : "scale(1)",
                transition: ".3s"
            }}
        >

            <h2>{skill.name}</h2>

            <p
                style={{
                    marginTop: "15px"
                }}
            >
                Current : <b>{skill.current}%</b>
            </p>

            <p>
                Target : <b>{skill.target}%</b>
            </p>

            <div
                style={{
                    width: "100%",
                    height: "12px",
                    background: "#E5E7EB",
                    borderRadius: "20px",
                    overflow: "hidden",
                    marginTop: "20px"
                }}
            >

                <div
                    style={{
                        width: `${skill.current}%`,
                        height: "100%",
                        background: skill.color,
                        transition: "1s"
                    }}
                />

            </div>

        </div>

    );

}

/* ================================= */
/* Learning Card */
/* ================================= */

function LearningCard({

    title,

    description,

    color

}) {

    return (

        <div
            className="card"
            style={{
                borderTop: `6px solid ${color}`
            }}
        >

            <h3>{title}</h3>

            <p
                style={{
                    marginTop: "15px",
                    color: "#6B7280"
                }}
            >
                {description}
            </p>

        </div>

    );

}

/* ================================= */
/* Progress Card */
/* ================================= */

function ProgressCard({

    title,

    value,

    color

}) {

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
                    fontSize: "48px",
                    marginTop: "20px"
                }}
            >
                {value}
            </h1>

        </div>

    );

}

/* ================================= */
/* Roadmap Card */
/* ================================= */

function RoadmapCard({

    week,

    task

}) {

    return (

        <div
            className="card"
            style={{
                borderLeft: "6px solid #2563EB"
            }}
        >

            <h3>{week}</h3>

            <p
                style={{
                    marginTop: "15px",
                    lineHeight: "1.8"
                }}
            >
                {task}
            </p>

        </div>

    );

}

export default SkillGap;