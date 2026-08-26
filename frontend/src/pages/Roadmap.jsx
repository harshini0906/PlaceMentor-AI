import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/theme.css";
import api from "../services/api";

function Roadmap() {

    const [roadmap, setRoadmap] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadRoadmap();

    }, []);

    async function loadRoadmap() {

        try {

            const userId = localStorage.getItem("userId");

            const response = await api.get(
                `/roadmap/${userId}`
            );

            setRoadmap(response.data);

        }

        catch (err) {

            console.log(err);

            alert("Unable to load roadmap.");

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

                            padding: "100px",

                            textAlign: "center"

                        }}

                    >

                        <h1>

                            📚 Loading AI Roadmap...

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
                {/* ===================================== */}
{/* Hero Section */}
{/* ===================================== */}

<div

    className="card"

    style={{

        background:
            "linear-gradient(135deg,#2563EB,#7C3AED)",

        color: "white",

        marginBottom: "30px"

    }}

>

    <h1
        style={{
            color: "white"
        }}
    >

        📚 AI Career Roadmap

    </h1>

    <p

        style={{

            marginTop: "15px",

            color: "#E5E7EB",

            lineHeight: "1.8"

        }}

    >

        Personalized learning roadmap generated using
        your latest resume analysis.

    </p>

</div>
{/* ===================================== */}
{/* Progress */}
{/* ===================================== */}

<div

    className="card"

    style={{

        textAlign: "center",

        marginBottom: "35px"

    }}

>

    <h2>

        Overall Progress

    </h2>

    <div

        style={{

            width: "170px",

            height: "170px",

            borderRadius: "50%",

            margin: "30px auto",

            display: "flex",

            justifyContent: "center",

            alignItems: "center",

            background: `conic-gradient(
                #2563EB
                ${roadmap.overall_progress * 3.6}deg,
                #E5E7EB 0deg
            )`

        }}

    >

        <div

            style={{

                width: "120px",

                height: "120px",

                background: "white",

                borderRadius: "50%",

                display: "flex",

                justifyContent: "center",

                alignItems: "center",

                fontSize: "34px",

                fontWeight: "bold",

                color: "#2563EB"

            }}

        >

            {roadmap.overall_progress}%

        </div>

    </div>

    <h3>

        Goal

    </h3>

    <p

        style={{

            color: "#6B7280",

            marginTop: "10px"

        }}

    >

        {roadmap.goal}

    </p>

</div>
{/* ===================================== */}
{/* Missing Skills */}
{/* ===================================== */}

<div
    className="card"
    style={{
        marginBottom: "35px"
    }}
>

    <h2
        style={{
            color: "#EF4444"
        }}
    >
        🚀 Skills To Improve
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
            roadmap.missing_skills.length === 0 ?

            (

                <span
                    style={{
                        color:"#10B981",
                        fontWeight:"bold"
                    }}
                >
                    No missing skills detected 🎉
                </span>

            )

            :

            roadmap.missing_skills.map((skill,index)=>(

                <span
                    key={index}
                    style={{
                        background:"#2563EB",
                        color:"white",
                        padding:"10px 18px",
                        borderRadius:"25px",
                        fontWeight:"bold",
                        fontSize:"15px"
                    }}
                >
                    {skill}
                </span>

            ))

        }

    </div>

</div>



{/* ===================================== */}
{/* AI Weekly Roadmap */}
{/* ===================================== */}

<div
    className="card"
>

    <h2
        style={{
            color:"#2563EB",
            marginBottom:"35px"
        }}
    >
        📅 AI Weekly Learning Roadmap
    </h2>

    {

        roadmap.weeks.map((week)=>(

            <div

                key={week.week}

                style={{

                    display:"flex",

                    gap:"25px",

                    marginBottom:"35px",

                    alignItems:"flex-start"

                }}

            >

                {/* Circle */}

                <div

                    style={{

                        width:"70px",

                        height:"70px",

                        borderRadius:"50%",

                        background:"#2563EB",

                        color:"white",

                        display:"flex",

                        justifyContent:"center",

                        alignItems:"center",

                        fontSize:"24px",

                        fontWeight:"bold",

                        flexShrink:0

                    }}

                >

                    {week.week}

                </div>


                {/* Card */}

                <div

                    style={{

                        flex:1,

                        background:"#F9FAFB",

                        borderRadius:"12px",

                        padding:"25px",

                        border:"1px solid #E5E7EB"

                    }}

                >

                    <h2
                        style={{
                            color:"#2563EB"
                        }}
                    >

                        {week.title}

                    </h2>

                    <ul

                        style={{

                            marginTop:"20px",

                            lineHeight:"2"

                        }}

                    >

                        {

                            week.tasks.map((task,index)=>(

                                <li key={index}>

                                    {task}

                                </li>

                            ))

                        }

                    </ul>

                </div>

            </div>

        ))

    }

</div>
{/* ===================================== */}
{/* Learning Resources */}
{/* ===================================== */}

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
        📚 Recommended Learning Resources
    </h2>

    <div
        style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
            gap: "20px"
        }}
    >

        {

            roadmap.resources.map((resource, index) => (

                <a

                    key={index}

                    href={resource.url}

                    target="_blank"

                    rel="noreferrer"

                    style={{

                        textDecoration: "none",

                        color: "inherit"

                    }}

                >

                    <div

                        style={{

                            background: "#F9FAFB",

                            border: "1px solid #E5E7EB",

                            borderRadius: "12px",

                            padding: "22px",

                            transition: ".3s",

                            cursor: "pointer"

                        }}

                    >

                        <h3
                            style={{
                                color: "#2563EB"
                            }}
                        >
                            {resource.name}
                        </h3>

                        <p
                            style={{
                                color: "#6B7280",
                                marginTop: "10px",
                                fontSize: "14px"
                            }}
                        >
                            Click to open resource
                        </p>

                    </div>

                </a>

            ))

        }

    </div>

</div>



{/* ===================================== */}
{/* AI Recommendation */}
{/* ===================================== */}

<div
    className="card"
    style={{
        marginTop: "35px",
        borderLeft: "6px solid #7C3AED"
    }}
>

    <h2
        style={{
            color: "#7C3AED"
        }}
    >
        🤖 AI Recommendation
    </h2>

    <p
        style={{
            marginTop: "20px",
            lineHeight: "2",
            color: "#374151",
            fontSize: "17px"
        }}
    >

        {roadmap.recommendation}

    </p>

</div>



{/* ===================================== */}
{/* Footer */}
{/* ===================================== */}

<div
    style={{
        marginTop: "45px",
        textAlign: "center",
        color: "#6B7280",
        fontSize: "15px"
    }}
>

    © 2026 PlaceMentor AI • AI Career Roadmap

</div>

</div>

</div>

);

}

export default Roadmap;