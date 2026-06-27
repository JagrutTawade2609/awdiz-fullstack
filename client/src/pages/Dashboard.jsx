import { useEffect, useState } from "react";
import api from "../config/axiosConfig";

function Dashboard() {
    const [dashboard, setDashboard] = useState({});
    const getDashboard = async () => {
        const response = await api.get("/report/dashboard", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        setDashboard(response.data);
    };
    useEffect(() => {
        getDashboard();
    }, []);
    return (
        <div>
            <h2>Dashboard</h2>
            <h3>Total Employees : {dashboard.totalEmployees}</h3>
        </div>
    );
}
export default Dashboard;