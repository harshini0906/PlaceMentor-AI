import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/theme.css";
import api from "../services/api";

function ResumeHistory() {

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedResume, setSelectedResume] = useState(null);

    useEffect(() => {
        loadHistory();
    }, []);

    async function loadHistory() {

        try {

            const userId = localStorage.getItem("userId");

            const response = await api.get(
                `/resume/history/${userId}`
            );

            setHistory(response.data || []);

        }

        catch (err) {

            console.log(err);

            alert("Unable to load resume history.");

            setHistory([]);

        }

        finally {

            setLoading(false);

        }

    }

    async function viewResume(id) {

        try {

            const response = await api.get(
                `/resume/view/${id}`
            );

            console.log(response.data);

            setSelectedResume(response.data);

        }

        catch (err) {

            console.log(err);

            alert("Unable to load resume.");

        }

    }

    async function downloadResume(id) {

        try {

            const response = await api.get(
                `/resume/download/${id}`,
                {
                    responseType: "blob"
                }
            );

            const url = window.URL.createObjectURL(
                new Blob([response.data])
            );

            const resume = history.find(
                item => item.id === id
            );

            const link = document.createElement("a");

            link.href = url;
            link.download = resume.file_name;

            document.body.appendChild(link);

            link.click();

            link.remove();

            window.URL.revokeObjectURL(url);

        }

        catch (err) {

            console.log(err);

            alert("Unable to download resume.");

        }

    }

    async function deleteResume(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resume?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(
                `/resume/delete/${id}`
            );

            setHistory(
                history.filter(
                    item => item.id !== id
                )
            );

            alert("Resume deleted successfully.");

        }

        catch (err) {

            console.log(err);

            alert("Unable to delete resume.");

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
                            textAlign: "center",
                            padding: "80px"
                        }}
                    >

                        <h1>📂 Loading Resume History...</h1>

                    </div>

                </div>

            </div>

        );

    }

    const totalUploads = history.length;

    return (

        <div className="page">

            <Sidebar />

            <div className="main">

                <Navbar />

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
                        📂 Resume History
                    </h1>

                    <p
                        style={{
                            color: "#E0E7FF",
                            marginTop: "15px"
                        }}
                    >
                        View, download and manage all your uploaded resumes.
                    </p>

                </div>

                <div
                    className="card"
                    style={{
                        textAlign: "center",
                        marginBottom: "30px"
                    }}
                >

                    <h2>Total Resume Uploads</h2>

                    <h1
                        style={{
                            color: "#2563EB",
                            fontSize: "55px"
                        }}
                    >
                        {totalUploads}
                    </h1>

                </div>
                                <div className="card">

                    <h2
                        style={{
                            color: "#2563EB",
                            marginBottom: "25px"
                        }}
                    >
                        📋 Uploaded Resume History
                    </h2>


                    {

                        history.length === 0 ? (

                            <div
                                style={{
                                    textAlign: "center",
                                    padding: "60px"
                                }}
                            >

                                <h2>
                                    No Resume History Found
                                </h2>


                                <p
                                    style={{
                                        marginTop: "15px",
                                        color: "#6B7280"
                                    }}
                                >
                                    Upload your first resume to begin tracking your progress.
                                </p>


                            </div>

                        ) : (

                            <div
                                style={{
                                    overflowX: "auto"
                                }}
                            >

                                <table
                                    style={{
                                        width: "100%",
                                        borderCollapse: "collapse"
                                    }}
                                >

                                    <thead>

                                        <tr
                                            style={{
                                                background:"#2563EB",
                                                color:"white"
                                            }}
                                        >

                                            <th style={tableHead}>
                                                Resume
                                            </th>

                                            <th style={tableHead}>
                                                Uploaded On
                                            </th>

                                            <th style={tableHead}>
                                                Resume Score
                                            </th>

                                            <th style={tableHead}>
                                                ATS Score
                                            </th>

                                            <th style={tableHead}>
                                                Placement
                                            </th>

                                            <th style={tableHead}>
                                                Actions
                                            </th>


                                        </tr>


                                    </thead>


                                    <tbody>


                                    {

                                        history.map((item)=>(

                                            <tr
                                                key={item.id}
                                                style={{
                                                    borderBottom:
                                                    "1px solid #E5E7EB"
                                                }}
                                            >


                                                <td style={tableCell}>
                                                    {item.file_name}
                                                </td>


                                                <td style={tableCell}>
                                                    {item.created_at}
                                                </td>



                                                <td
                                                    style={{
                                                        ...tableCell,
                                                        color:"#2563EB",
                                                        fontWeight:"bold"
                                                    }}
                                                >
                                                    {item.resume_score}/10
                                                </td>



                                                <td
                                                    style={{
                                                        ...tableCell,
                                                        color:"#10B981",
                                                        fontWeight:"bold"
                                                    }}
                                                >
                                                    {item.ats_score}/10
                                                </td>



                                                <td
                                                    style={{
                                                        ...tableCell,
                                                        color:"#7C3AED",
                                                        fontWeight:"bold"
                                                    }}
                                                >
                                                    {item.placement_readiness}/10
                                                </td>



                                                <td style={tableCell}>


                                                    <div
                                                        style={{
                                                            display:"flex",
                                                            justifyContent:"center",
                                                            gap:"10px",
                                                            flexWrap:"wrap"
                                                        }}
                                                    >



                                                        <button
                                                            className="primary-btn"
                                                            onClick={()=>
                                                                viewResume(item.id)
                                                            }
                                                        >

                                                            👁 View

                                                        </button>




                                                        <button
                                                            className="primary-btn"
                                                            style={{
                                                                background:"#10B981"
                                                            }}
                                                            onClick={()=>
                                                                downloadResume(item.id)
                                                            }
                                                        >

                                                            📄 Download

                                                        </button>





                                                        <button
                                                            className="primary-btn"
                                                            style={{
                                                                background:"#EF4444"
                                                            }}
                                                            onClick={()=>
                                                                deleteResume(item.id)
                                                            }
                                                        >

                                                            🗑 Delete

                                                        </button>



                                                    </div>


                                                </td>


                                            </tr>


                                        ))

                                    }


                                    </tbody>


                                </table>


                            </div>


                        )


                    }


                </div>
                                {/* ================================= */}
                {/* Resume Details Popup */}
                {/* ================================= */}

                {

                    selectedResume && (

                        <div
                            style={{
                                position: "fixed",
                                inset: 0,
                                background: "rgba(0,0,0,0.55)",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                zIndex: 9999
                            }}
                        >

                            <div
                                className="card"
                                style={{
                                    width: "900px",
                                    maxHeight: "85vh",
                                    overflowY: "auto",
                                    padding: "35px",
                                    position: "relative"
                                }}
                            >

                                <button
                                    className="primary-btn"
                                    style={{
                                        position: "absolute",
                                        top: 20,
                                        right: 20,
                                        background: "#EF4444"
                                    }}
                                    onClick={() =>
                                        setSelectedResume(null)
                                    }
                                >

                                    ✖ Close

                                </button>


                                <h2
                                    style={{
                                        color: "#2563EB",
                                        marginBottom: "25px"
                                    }}
                                >

                                    {selectedResume.file_name}

                                </h2>


                                <p>

                                    <b>Resume Score :</b>{" "}

                                    {selectedResume.resume_score}/10

                                </p>


                                <p>

                                    <b>ATS Score :</b>{" "}

                                    {selectedResume.ats_score}/10

                                </p>


                                <p>

                                    <b>Placement Readiness :</b>{" "}

                                    {selectedResume.placement_readiness}/10

                                </p>


                                <hr
                                    style={{
                                        margin: "25px 0"
                                    }}
                                />


                                <h3
                                    style={{
                                        color: "#10B981"
                                    }}
                                >

                                    ✅ Strengths

                                </h3>


                                <ul
                                    style={{
                                        marginTop: "10px",
                                        lineHeight: "2"
                                    }}
                                >

                                    {

                                        selectedResume.strengths?.map(

                                            (item, index) => (

                                                <li key={index}>

                                                    {item}

                                                </li>

                                            )

                                        )

                                    }

                                </ul>


                                <h3
                                    style={{
                                        color: "#EF4444",
                                        marginTop: "30px"
                                    }}
                                >

                                    ❌ Weaknesses

                                </h3>


                                <ul
                                    style={{
                                        marginTop: "10px",
                                        lineHeight: "2"
                                    }}
                                >

                                    {

                                        selectedResume.weaknesses?.map(

                                            (item, index) => (

                                                <li key={index}>

                                                    {item}

                                                </li>

                                            )

                                        )

                                    }

                                </ul>


                                <h3
                                    style={{
                                        color: "#F59E0B",
                                        marginTop: "30px"
                                    }}
                                >

                                    💡 Missing Skills

                                </h3>


                                <ul
                                    style={{
                                        marginTop: "10px",
                                        lineHeight: "2"
                                    }}
                                >

                                    {

                                        selectedResume.missing_skills?.map(

                                            (item, index) => (

                                                <li key={index}>

                                                    {item}

                                                </li>

                                            )

                                        )

                                    }

                                </ul>


                                <h3
                                    style={{
                                        color: "#7C3AED",
                                        marginTop: "30px"
                                    }}
                                >

                                    🎯 Recommended Jobs

                                </h3>


                                <ul
                                    style={{
                                        marginTop: "10px",
                                        lineHeight: "2"
                                    }}
                                >

                                    {

                                        selectedResume.recommended_jobs?.map(

                                            (item, index) => (

                                                <li key={index}>

                                                    {item}

                                                </li>

                                            )

                                        )

                                    }

                                </ul>

                            </div>

                        </div>

                    )

                }
                                <div
                    style={{
                        marginTop: "50px",
                        textAlign: "center",
                        color: "#6B7280",
                        fontSize: "15px"
                    }}
                >

                    © 2026 PlaceMentor AI • Resume History

                </div>

            </div>

        </div>

    );

}

/* ================================= */
/* Table Styles */
/* ================================= */

const tableHead = {

    padding: "16px",

    textAlign: "center",

    fontWeight: "bold",

    fontSize: "16px"

};

const tableCell = {

    padding: "16px",

    textAlign: "center",

    color: "#374151"

};

export default ResumeHistory;