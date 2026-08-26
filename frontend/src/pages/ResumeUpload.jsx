import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "../styles/theme.css";

function ResumeUpload() {

    const navigate = useNavigate();

    const [file, setFile] = useState(null);

    const [uploading, setUploading] = useState(false);

    async function uploadResume() {

        if (!file) {

            alert("Please select a PDF resume.");

            return;

        }

        try {

            setUploading(true);

            const formData = new FormData();

            formData.append(
                "user_id",
                localStorage.getItem("userId")
            );

            formData.append(
                "file",
                file
            );

            const response = await api.post(

                "/resume/upload",

                formData,

                {

                    headers: {

                        "Content-Type": "multipart/form-data"

                    }

                }

            );

            localStorage.setItem("resumeUploaded", "true");

            navigate(
                "/resume-analysis",
                {
                    state: response.data.analysis
                }
            );

        }

        catch (err) {

            console.log(err);

            alert(

                err.response?.data?.detail ||

                "Resume upload failed."

            );

        }

        finally {

            setUploading(false);

        }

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

                        padding: "35px",

                        marginBottom: "35px"

                    }}

                >

                    <h1 style={{ color: "white" }}>
                        📄 Resume Analyzer
                    </h1>

                    <p

                        style={{

                            color: "#E0E7FF",

                            marginTop: "12px"

                        }}

                    >

                        Upload your latest resume and receive an
                        AI-powered analysis including ATS score,
                        strengths, weaknesses and placement readiness.

                    </p>

                </div>

                {/* Upload Card */}

                <div

                    className="card"

                    style={{

                        maxWidth: "700px",

                        margin: "0 auto",

                        textAlign: "center",

                        padding: "50px"

                    }}

                >

                    <img

                        src="/resume.png"

                        alt="Resume"

                        style={{

                            width: "130px",

                            marginBottom: "25px"

                        }}

                    />

                    <h2>

                        Upload Resume

                    </h2>

                    <p

                        style={{

                            color: "#6B7280",

                            marginTop: "12px",

                            lineHeight: "1.8"

                        }}

                    >

                        Supported format:
                        <b> PDF only</b>

                    </p>

                    <input

                        type="file"

                        accept=".pdf"

                        style={{

                            marginTop: "30px"

                        }}

                        onChange={(e)=>

                            setFile(e.target.files[0])

                        }

                    />

                    {

                        file &&

                        <div

                            style={{

                                marginTop: "20px",

                                color: "#2563EB",

                                fontWeight: "bold"

                            }}

                        >

                            Selected:

                            {" "}

                            {file.name}

                        </div>

                    }

                    <button

                        className="primary-btn"

                        style={{

                            width: "100%",

                            marginTop: "35px"

                        }}

                        onClick={uploadResume}

                    >

                        {

                            uploading

                            ?

                            "Analyzing Resume..."

                            :

                            "Upload & Analyze"

                        }

                    </button>

                </div>

                {/* Tips */}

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
                        💡 Resume Tips
                    </h2>

                    <ul

                        style={{

                            marginTop: "20px",

                            lineHeight: "2"

                        }}

                    >

                        <li>Use a professional PDF format.</li>

                        <li>Add your latest projects.</li>

                        <li>Include technical skills.</li>

                        <li>Mention internships and certifications.</li>

                        <li>Keep the resume within one page.</li>

                    </ul>

                </div>

                <div

                    style={{

                        marginTop: "40px",

                        textAlign: "center",

                        color: "#6B7280"

                    }}

                >

                    © 2026 PlaceMentor AI • Resume Analyzer

                </div>

            </div>

        </div>

    );

}

export default ResumeUpload;