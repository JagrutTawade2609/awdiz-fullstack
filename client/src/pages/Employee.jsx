import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../config/axiosConfig";
import { setEmployees } from "../redux/employeeSlice";

function Employees() {
    const dispatch = useDispatch();
    const employees = useSelector(state => state.employee.employees);
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        department: "",
        salary: "",
        skills: ""
    });
    const [editId, setEditId] = useState("");
    const config = {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    };
    const getEmployees = async () => {
        try {
            const response = await api.get("/employees", config);
            dispatch(setEmployees(response.data.employees));
        } catch (error) {
            alert(error.response?.data?.message);
        }
    };
    useEffect(() => {
        getEmployees();
    }, []);
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async () => {
        const employee = {...formData,skills: formData.skills.split(",")};
        try {
            if (editId) {
                await api.put(`/employees/${editId}`, employee, config);
            } else {
                await api.post("/employees", employee, config);
            }
            getEmployees();
            setEditId("");
            setFormData({
                name: "",
                age: "",
                department: "",
                salary: "",
                skills: ""
            });
        } catch (error) {
            alert(error.response?.data?.message);
        }
    };
    const handleEdit = (employee) => {
        setEditId(employee._id);

        setFormData({
            name: employee.name,
            age: employee.age,
            department: employee.department,
            salary: employee.salary,
            skills: employee.skills.join(",")
        });
    };
    const handleDelete = async (id) => {
        try {
            await api.delete(`/employees/${id}`, config);
            getEmployees();
        } catch (error) {
            alert(error.response?.data?.message);
        }
    };
    return (
        <div>
            <h2>Employees</h2>
            <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
            <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} />
            <input type="text" name="department" placeholder="Department" value={formData.department} onChange={handleChange} />
            <input type="number" name="salary" placeholder="Salary" value={formData.salary} onChange={handleChange} />
            <input type="text" name="skills" placeholder="React,Node" value={formData.skills} onChange={handleChange} />
            <button onClick={handleSubmit}>
                {editId ? "Update Employee" : "Add Employee"}
            </button>

            <br /><br />

            <table border="1">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Skills</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map(employee => (
                        <tr key={employee._id}>
                            <td>{employee.name}</td>
                            <td>{employee.age}</td>
                            <td>{employee.department}</td>
                            <td>{employee.salary}</td>
                            <td>{employee.skills.join(", ")}</td>
                            <td>
                                <button onClick={() => handleEdit(employee)}>Edit</button>
                                <button onClick={() => handleDelete(employee._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default Employees;