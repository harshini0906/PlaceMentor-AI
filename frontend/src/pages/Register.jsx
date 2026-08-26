import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import "../styles/theme.css";

function Register() {

    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    async function register() {

        if (!fullName || !email || !password) {

            alert("Please fill all fields.");

            return;

        }

        try {

            setLoading(true);

            await api.post("/auth/register", {

                full_name: fullName,

                email,

                password

            });

            alert("Registration Successful!");

            navigate("/");

        }

        catch (err) {

            console.log(err);

            alert(

                err.response?.data?.detail ||

                "Registration Failed"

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

                    width: "460px",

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

                        Create Account

                    </h1>

                    <p

                        style={{

                            color: "#6B7280"

                        }}

                    >

                        Join PlaceMentor AI

                    </p>

                </div>

                <label>Full Name</label>

                <input

                    className="input"

                    value={fullName}

                    onChange={(e) => setFullName(e.target.value)}

                    placeholder="Enter Full Name"

                />

                <label

                    style={{

                        display: "block",

                        marginTop: "18px"

                    }}

                >

                    Email

                </label>

                <input

                    className="input"

                    type="email"

                    value={email}

                    onChange={(e) => setEmail(e.target.value)}

                    placeholder="Enter Email"

                />

                <label

                    style={{

                        display: "block",

                        marginTop: "18px"

                    }}

                >

                    Password

                </label>

                <input

                    className="input"

                    type="password"

                    value={password}

                    onChange={(e) => setPassword(e.target.value)}

                    placeholder="Enter Password"

                />

                <button

                    className="primary-btn"

                    style={{

                        width: "100%",

                        marginTop: "30px"

                    }}

                    onClick={register}

                    disabled={loading}

                >

                    {

                        loading

                            ? "Creating Account..."

                            : "Register"

                    }

                </button>

                <p

                    style={{

                        textAlign: "center",

                        marginTop: "25px"

                    }}

                >

                    Already have an account?

                    <Link

                        to="/"

                        style={{

                            color: "#2563EB",

                            fontWeight: "bold",

                            textDecoration: "none",

                            marginLeft: "6px"

                        }}

                    >

                        Login

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Register;