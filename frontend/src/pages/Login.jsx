import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import "../styles/theme.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    async function login() {

        if (!email || !password) {
            alert("Please fill all fields.");
            return;
        }

        try {

            setLoading(true);

            const response = await api.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem(
                "userId",
                response.data.user.id
            );

            localStorage.setItem(
                "userName",
                response.data.user.name
            );

            navigate("/dashboard");

        }

        catch (err) {

            alert(
                err.response?.data?.detail ||
                "Invalid Credentials"
            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background:
                    "linear-gradient(135deg,#2563EB,#7C3AED)"
            }}
        >

            <div
                className="card"
                style={{
                    width: "430px",
                    padding: "40px"
                }}
            >

                <div
                    style={{
                        textAlign: "center",
                        marginBottom: "30px"
                    }}
                >

                    <img
                        src="/logo.png"
                        alt="logo"
                        style={{
                            width: "90px",
                            marginBottom: "15px"
                        }}
                    />

                    <h1
                        style={{
                            color: "#2563EB"
                        }}
                    >
                        PlaceMentor AI
                    </h1>

                    <p
                        style={{
                            color: "#6B7280"
                        }}
                    >
                        AI Powered Placement Platform
                    </p>

                </div>

                <label>Email</label>

                <input
                    className="input"
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                />

                <label
                    style={{
                        marginTop:"18px",
                        display:"block"
                    }}
                >
                    Password
                </label>

                <input
                    className="input"
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />

                <button
                    className="primary-btn"
                    style={{
                        width:"100%",
                        marginTop:"30px"
                    }}
                    onClick={login}
                >

                    {loading
                        ? "Signing In..."
                        : "Login"}

                </button>

                <p
                    style={{
                        textAlign:"center",
                        marginTop:"25px"
                    }}
                >

                    Don't have an account?

                    <Link
                        to="/register"
                        style={{
                            color:"#2563EB",
                            fontWeight:"bold",
                            textDecoration:"none",
                            marginLeft:"6px"
                        }}
                    >

                        Register

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;