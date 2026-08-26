import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/theme.css";

function CompanyPreparation() {

    const [selectedCompany, setSelectedCompany] = useState("Google");

    const companies = [

        {
            name: "Google",
            color: "#4285F4",
            package: "₹45 LPA",
            difficulty: "Very High"
        },

        {
            name: "Microsoft",
            color: "#00A4EF",
            package: "₹42 LPA",
            difficulty: "High"
        },

        {
            name: "Amazon",
            color: "#FF9900",
            package: "₹40 LPA",
            difficulty: "High"
        },

        {
            name: "Adobe",
            color: "#FF0000",
            package: "₹38 LPA",
            difficulty: "High"
        },

        {
            name: "Oracle",
            color: "#F80000",
            package: "₹25 LPA",
            difficulty: "Medium"
        },

        {
            name: "Salesforce",
            color: "#00A1E0",
            package: "₹45 LPA",
            difficulty: "Very High"
        },

        {
            name: "TCS",
            color: "#2563EB",
            package: "₹7 LPA",
            difficulty: "Easy"
        },

        {
            name: "Infosys",
            color: "#7C3AED",
            package: "₹6.5 LPA",
            difficulty: "Easy"
        },

        {
            name: "Wipro",
            color: "#9333EA",
            package: "₹6 LPA",
            difficulty: "Easy"
        },

        {
            name: "Accenture",
            color: "#A100FF",
            package: "₹8 LPA",
            difficulty: "Medium"
        }

    ];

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
                        🏢 Company Preparation
                    </h1>

                    <p
                        style={{
                            color: "#E0E7FF",
                            marginTop: "15px",
                            lineHeight: "1.8"
                        }}
                    >
                        Prepare company-wise coding rounds,
                        aptitude, interview questions,
                        resume tips and placement roadmap
                        with AI assistance.
                    </p>

                </div>

                {/* Companies */}

                <h2
                    style={{
                        color: "#2563EB",
                        marginBottom: "25px"
                    }}
                >
                    Top Recruiting Companies
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(230px,1fr))",
                        gap: "20px"
                    }}
                >

                    {

                        companies.map((company, index) => (

                            <div

                                key={index}

                                className="card"

                                onClick={() =>
                                    setSelectedCompany(company.name)
                                }

                                style={{

                                    cursor: "pointer",

                                    borderTop:
                                        `6px solid ${company.color}`,

                                    transition: ".3s",

                                    background:
                                        selectedCompany === company.name
                                            ? "#EFF6FF"
                                            : "white"

                                }}

                            >

                                <h2
                                    style={{
                                        color: company.color
                                    }}
                                >
                                    {company.name}
                                </h2>

                                <p
                                    style={{
                                        marginTop: "15px"
                                    }}
                                >
                                    💰 {company.package}
                                </p>

                                <p
                                    style={{
                                        marginTop: "8px"
                                    }}
                                >
                                    ⭐ {company.difficulty}
                                </p>

                            </div>

                        ))

                    }

                </div>
                                {/* ================================= */}
                {/* Selected Company Overview */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "40px"
                    }}
                >

                    <h1
                        style={{
                            color: "#2563EB"
                        }}
                    >
                        {selectedCompany} Preparation Guide
                    </h1>

                    <p
                        style={{
                            marginTop: "15px",
                            color: "#6B7280",
                            lineHeight: "1.8"
                        }}
                    >
                        Get company-specific preparation roadmap,
                        interview pattern, coding topics and AI
                        recommendations to maximize your chances
                        of getting selected.
                    </p>

                </div>

                {/* ================================= */}
                {/* Hiring Process */}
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
                        📋 Hiring Process
                    </h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(220px,1fr))",
                            gap: "20px",
                            marginTop: "25px"
                        }}
                    >

                        <StepCard
                            number="1"
                            title="Online Assessment"
                            color="#2563EB"
                        />

                        <StepCard
                            number="2"
                            title="Coding Round"
                            color="#10B981"
                        />

                        <StepCard
                            number="3"
                            title="Technical Interview"
                            color="#F59E0B"
                        />

                        <StepCard
                            number="4"
                            title="HR Interview"
                            color="#7C3AED"
                        />

                    </div>

                </div>

                {/* ================================= */}
                {/* Eligibility */}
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
                        ✅ Eligibility Criteria
                    </h2>

                    <ul
                        style={{
                            marginTop: "20px",
                            lineHeight: "2"
                        }}
                    >

                        <li>Minimum 7.0 CGPA recommended.</li>

                        <li>No active backlogs.</li>

                        <li>Strong programming fundamentals.</li>

                        <li>Good communication skills.</li>

                        <li>Problem solving ability.</li>

                        <li>Knowledge of DBMS, OS and Computer Networks.</li>

                    </ul>

                </div>

                {/* ================================= */}
                {/* Required Skills */}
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
                        💻 Required Skills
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
                            "DSA",
                            "Java",
                            "Python",
                            "SQL",
                            "DBMS",
                            "Operating Systems",
                            "Computer Networks",
                            "OOP",
                            "Git",
                            "GitHub",
                            "REST API",
                            "Problem Solving"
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
                {/* AI Preparation Score */}
                {/* ================================= */}

                <div
                    className="card"
                    style={{
                        marginTop: "35px",
                        textAlign: "center"
                    }}
                >

                    <h2>
                        🤖 AI Preparation Score
                    </h2>

                    <div
                        style={{
                            width: "170px",
                            height: "170px",
                            margin: "35px auto",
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
                                width: "125px",
                                height: "125px",
                                background: "white",
                                borderRadius: "50%",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                fontSize: "36px",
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
                        Complete coding practice, aptitude and mock
                        interviews to reach 100% preparation.
                    </p>

                </div>
                                {/* ================================= */}
                {/* DSA Topics */}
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
                        💻 Important DSA Topics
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
                            "Arrays",
                            "Strings",
                            "Linked List",
                            "Stack",
                            "Queue",
                            "Trees",
                            "BST",
                            "Heap",
                            "HashMap",
                            "Graph",
                            "Greedy",
                            "Recursion",
                            "Backtracking",
                            "Dynamic Programming",
                            "Sliding Window",
                            "Binary Search"
                        ].map((topic) => (

                            <span
                                key={topic}
                                style={{
                                    background: "#2563EB",
                                    color: "white",
                                    padding: "10px 18px",
                                    borderRadius: "25px",
                                    fontWeight: "bold"
                                }}
                            >
                                {topic}
                            </span>

                        ))}

                    </div>

                </div>

                {/* ================================= */}
                {/* Aptitude Topics */}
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
                        📝 Aptitude Topics
                    </h2>

                    <ul
                        style={{
                            marginTop: "20px",
                            lineHeight: "2"
                        }}
                    >

                        <li>Quantitative Aptitude</li>

                        <li>Logical Reasoning</li>

                        <li>Verbal Ability</li>

                        <li>Probability</li>

                        <li>Permutation & Combination</li>

                        <li>Time & Work</li>

                        <li>Time, Speed & Distance</li>

                        <li>Profit & Loss</li>

                        <li>Percentage & Ratio</li>

                        <li>Data Interpretation</li>

                    </ul>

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
                            color: "#7C3AED"
                        }}
                    >
                        🎤 Frequently Asked HR Questions
                    </h2>

                    <ul
                        style={{
                            marginTop: "20px",
                            lineHeight: "2"
                        }}
                    >

                        <li>Tell me about yourself.</li>

                        <li>Why do you want to join our company?</li>

                        <li>Describe your strengths and weaknesses.</li>

                        <li>Explain one challenging project.</li>

                        <li>Where do you see yourself in 5 years?</li>

                        <li>Why should we hire you?</li>

                        <li>How do you handle pressure?</li>

                        <li>Tell me about a failure you faced.</li>

                    </ul>

                </div>

                {/* ================================= */}
                {/* Core Technical Subjects */}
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
                        📚 Core Technical Subjects
                    </h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(220px,1fr))",
                            gap: "20px",
                            marginTop: "25px"
                        }}
                    >

                        <SubjectCard
                            title="DBMS"
                            color="#2563EB"
                        />

                        <SubjectCard
                            title="Operating Systems"
                            color="#10B981"
                        />

                        <SubjectCard
                            title="Computer Networks"
                            color="#7C3AED"
                        />

                        <SubjectCard
                            title="OOP"
                            color="#F59E0B"
                        />

                        <SubjectCard
                            title="SQL"
                            color="#EF4444"
                        />

                        <SubjectCard
                            title="System Design"
                            color="#14B8A6"
                        />

                    </div>

                </div>

                {/* ================================= */}
                {/* 30-Day Roadmap */}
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
                        📅 30-Day Preparation Roadmap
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

                        <RoadmapCard
                            week="Week 1"
                            task="Arrays, Strings, Aptitude, DBMS"
                        />

                        <RoadmapCard
                            week="Week 2"
                            task="Trees, Graphs, OS, SQL"
                        />

                        <RoadmapCard
                            week="Week 3"
                            task="DP, Greedy, CN, Mock Interviews"
                        />

                        <RoadmapCard
                            week="Week 4"
                            task="Company Questions & Revision"
                        />

                    </div>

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
                        📚 Best Learning Resources
                    </h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(280px,1fr))",
                            gap: "20px",
                            marginTop: "25px"
                        }}
                    >

                        <ResourceCard
                            title="LeetCode"
                            description="Practice coding interview questions."
                            color="#F59E0B"
                        />

                        <ResourceCard
                            title="GeeksforGeeks"
                            description="DSA and CS fundamentals."
                            color="#10B981"
                        />

                        <ResourceCard
                            title="InterviewBit"
                            description="Company-specific interview preparation."
                            color="#2563EB"
                        />

                        <ResourceCard
                            title="HackerRank"
                            description="Coding and SQL practice."
                            color="#7C3AED"
                        />

                    </div>

                </div>

                {/* ================================= */}
                {/* AI Tips */}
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
                        💡 AI Preparation Tips
                    </h2>

                    <ul
                        style={{
                            marginTop: "20px",
                            lineHeight: "2"
                        }}
                    >

                        <li>Solve at least 2 coding problems every day.</li>

                        <li>Revise DBMS, OS and Computer Networks regularly.</li>

                        <li>Build 2-3 quality GitHub projects.</li>

                        <li>Practice mock interviews weekly.</li>

                        <li>Keep your resume ATS-friendly.</li>

                        <li>Research the company's interview pattern.</li>

                    </ul>

                </div>

                {/* ================================= */}
                {/* Preparation Statistics */}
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

                    <StatCard
                        title="Coding"
                        value="80%"
                        color="#2563EB"
                    />

                    <StatCard
                        title="Aptitude"
                        value="70%"
                        color="#10B981"
                    />

                    <StatCard
                        title="Technical"
                        value="75%"
                        color="#7C3AED"
                    />

                    <StatCard
                        title="Interview"
                        value="65%"
                        color="#F59E0B"
                    />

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
                            window.location.href = "/interview"
                        }
                    >
                        🎤 Start Mock Interview
                    </button>

                    <button
                        className="primary-btn"
                        onClick={() =>
                            window.location.href = "/roadmap"
                        }
                    >
                        📚 View Roadmap
                    </button>

                </div>

                {/* Footer */}

                <div
                    style={{
                        marginTop: "50px",
                        textAlign: "center",
                        color: "#6B7280"
                    }}
                >

                    © 2026 PlaceMentor AI • Company Preparation

                </div>

            </div>

        </div>

    );

}

/* ================================= */
/* Components */
/* ================================= */

function StepCard({ number, title, color }) {

    return (

        <div
            className="card"
            style={{
                borderTop: `6px solid ${color}`,
                textAlign: "center"
            }}
        >

            <h1
                style={{
                    color,
                    fontSize: "50px"
                }}
            >
                {number}
            </h1>

            <h3
                style={{
                    marginTop: "15px"
                }}
            >
                {title}
            </h3>

        </div>

    );

}

function SubjectCard({ title, color }) {

    return (

        <div
            className="card"
            style={{
                borderLeft: `6px solid ${color}`,
                textAlign: "center"
            }}
        >

            <h3>{title}</h3>

        </div>

    );

}

function RoadmapCard({ week, task }) {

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

function ResourceCard({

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
                    color: "#6B7280",
                    lineHeight: "1.8"
                }}
            >
                {description}
            </p>

        </div>

    );

}

function StatCard({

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
                    marginTop: "20px",
                    fontSize: "48px"
                }}
            >
                {value}
            </h1>

        </div>

    );

}

export default CompanyPreparation;