import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import api from "../config/axiosConfig";
import { setUser } from "../redux/authSlice";

function Login() {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post("/auth/login", formData);
            localStorage.setItem("token", response.data.token);
            dispatch(setUser(response.data.user));
            alert(response.data.message);
            navigate("/home");
        }catch(error) {
            alert(error.response?.data?.message || "Login Failed");
        }
    };
    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                />
                <br /><br />
                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                />
                <br /><br />
                <button type="submit">
                    Login
                </button>
            </form>
            <br />
            <button onClick={() => navigate("/")}>
                Register
            </button>
        </div>
    );
}

export default Login;