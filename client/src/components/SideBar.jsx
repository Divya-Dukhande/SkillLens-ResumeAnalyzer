import { Link, useLocation } from "react-router-dom";

function SideBar() {

    const location = useLocation();

    return (

        <div className="w-64 min-h-screen bg-slate-950 text-white p-6">

            <h1 className="text-4xl font-bold mb-12">
                SkillLens
            </h1>

            <div className="space-y-4">

                <Link
                    to="/"
                    className={`block p-4 rounded-xl transition ${location.pathname === "/"
                        ? "bg-blue-600"
                        : "hover:bg-slate-800"
                        }`}
                >
                    📊 Dashboard
                </Link>

                <Link
                    to="/history"
                    className={`block p-4 rounded-xl transition ${location.pathname === "/history"
                        ? "bg-blue-600"
                        : "hover:bg-slate-800"
                        }`}
                >
                    📜 History
                </Link>

            </div>

        </div>

    );

}

export default SideBar;