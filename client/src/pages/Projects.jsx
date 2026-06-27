import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../config/axiosConfig";
import { setProjects } from "../redux/projectSlice";

function Projects() {

    const dispatch = useDispatch();
    const projects = useSelector(state => state.project.projects);
    const [employees, setEmployees] = useState([]);
    const [editId, setEditId] = useState("");
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        budget: "",
        employeeId: "",
        status: "pending"
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const getProjects = async () => {
        try {
            const response = await api.get("/projects", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            dispatch(setProjects(response.data.projects));

        } catch (error) {
            alert(error.response?.data?.message);
        }
    };

    const getEmployees = async () => {
        try {
            const response = await api.get("/employees", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setEmployees(response.data.employees);

        } catch (error) {
            alert(error.response?.data?.message);
        }
    };

    useEffect(() => {
        getProjects();
        getEmployees();
    }, []);

    const addProject = async () => {
        try {
            await api.post("/projects", formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            getProjects();
            setFormData({
                title: "",
                description: "",
                budget: "",
                employeeId: "",
                status: "pending"
            });

        } catch (error) {
            alert(error.response?.data?.message);
        }
    };

    const updateProject = async () => {
        try {
            await api.put(`/projects/${editId}`, formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            getProjects();

            setEditId("");

            setFormData({
                title: "",
                description: "",
                budget: "",
                employeeId: "",
                status: "pending"
            });

        } catch (error) {
            alert(error.response?.data?.message);
        }
    };

    const editProject = (project) => {
        setEditId(project._id);

        setFormData({
            title: project.title,
            description: project.description,
            budget: project.budget,
            employeeId: project.employeeId._id,
            status: project.status
        });
    };

    const deleteProject = async (id) => {
        try {
            await api.delete(`/projects/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            getProjects();

        } catch (error) {
            alert(error.response?.data?.message);
        }
    };

    return (
        <div>

            <h2>Projects</h2>

            <input
                type="text"
                name="title"
                placeholder="Title"
                value={formData.title}
                onChange={handleChange}
            />

            <input
                type="text"
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
            />

            <input
                type="number"
                name="budget"
                placeholder="Budget"
                value={formData.budget}
                onChange={handleChange}
            />

            <select
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
            >
                <option value="">Select Employee</option>

                {employees.map(employee => (
                    <option
                        key={employee._id}
                        value={employee._id}
                    >
                        {employee.name}
                    </option>
                ))}
            </select>

            <select
                name="status"
                value={formData.status}
                onChange={handleChange}
            >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
            </select>

            {
                editId
                    ? <button onClick={updateProject}>Update</button>
                    : <button onClick={addProject}>Add</button>
            }

            <br /><br />

            <table border="1">

                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Budget</th>
                        <th>Status</th>
                        <th>Employee</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {projects.map(project => (
                        <tr key={project._id}>

                            <td>{project.title}</td>
                            <td>{project.description}</td>
                            <td>{project.budget}</td>
                            <td>{project.status}</td>
                            <td>{project.employeeId?.name}</td>

                            <td>
                                <button onClick={() => editProject(project)}>
                                    Edit
                                </button>

                                <button onClick={() => deleteProject(project._id)}>
                                    Delete
                                </button>
                            </td>

                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Projects;