import { Link, useLocation } from "react-router-dom";

const menu = [

    ["🏠", "Dashboard", "/dashboard"],

    ["📄", "Resume", "/resume"],

    ["🏢", "Company", "/company"],

    ["🎯", "Skill Gap", "/skill-gap"],

    ["🎤", "Interview", "/interview"],

    ["📚", "Roadmap", "/roadmap"],

    ["👨‍💻", "Developer", "/developer"],

    ["📂", "History", "/history"],

    ["👤", "Profile", "/profile"]

];

export default function Sidebar() {

    const location = useLocation();

    return (

        <div
            style={{
                width: 260,
                background: "#1E3A8A",
                color: "white",
                padding: 25,
                minHeight: "100vh",
                position: "sticky",
                top: 0
            }}
        >

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 40
                }}
            >

                <img
    src="/logo.png"
    alt="PlaceMentor"
    style={{
        width: "52px",
        height: "52px",
        objectFit: "contain"
    }}
/>

                <div>

                    <h2 style={{ color: "white" }}>
                        PlaceMentor AI
                    </h2>

                </div>

            </div>

            {

                menu.map((item) => (

                    <Link

                        key={item[2]}

                        to={item[2]}

                        style={{

                            display: "block",

                            padding: "14px",

                            marginBottom: 8,

                            borderRadius: 10,

                            textDecoration: "none",

                            color: "white",

                            fontWeight:
                                location.pathname === item[2]
                                    ? "bold"
                                    : "normal",

                            background:
                                location.pathname === item[2]
                                    ? "#2563EB"
                                    : "transparent",

                            transition: "0.3s"

                        }}

                    >

                        {item[0]} {item[1]}

                    </Link>

                ))

            }

        </div>

    );

}