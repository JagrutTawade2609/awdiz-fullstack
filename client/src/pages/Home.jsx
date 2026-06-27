import { useState } from "react";
import Dashboard from "./Dashboard";
import Employees from "./Employee";
import Projects from "./Projects";
function Home() {
    const [page, setPage] = useState("dashboard");
    return (
        <div>
            <h1>Employee Management System</h1> <hr />
            <button onClick={() => setPage("dashboard")}>
                Dashboard
            </button>
            <button onClick={() => setPage("employees")}>
                Employees
            </button>
            <button onClick={() => setPage("projects")}>
                Projects
            </button>
            <hr />
            {
                page === "dashboard" && <Dashboard />
            }
            {
                page === "employees" && <Employees />
            }
            {
                page === "projects" && <Projects />
            }
        </div>
    );
}

export default Home;