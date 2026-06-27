import EmployeeModel from "../models/employee.schema.js";

export const createEmployee = async (req,res) => {
    try {
        const { name, age, department, salary, skills } = req.body;
        if(!name || !age || !department || !salary || !skills){
            return res.status(400).json({ message: "All fields are required!"})
        }
        const employee = new EmployeeModel({
            name: name,
            age: age,
            department: department,
            salary: salary,
            skills: skills,
            userId: req.user.id
        });
        await employee.save()
        res.status(200).json({ message: "Employee created successfully", employee})
    }catch(error){
        res.status(500).json({ message: "Error creating employee", error: error.message})
    }
};

export const getEmployees = async (req,res) => {
    try {
        const employees = await EmployeeModel.find().populate("userId")
        res.status(200).json({ message: "User fetched", employees })
    }catch(error){
        res.status(500).json({ message: "No such User"})
    }
};

export const updateEmployee = async (req,res) => {
    try {
        const employee = await EmployeeModel.findByIdAndUpdate(req.params.id,req.body,{new: true});
        if(!employee) {
            return res.status(404).json({ message: "Employee not found!"})
        }
        res.status(200).json({ message: "Employee updated!", employee})
    }catch(error){
        res.status(500).json({ message: "Update Failed!"})
    }
};

export const deleteEmployee = async (req,res) => {
    try {
        const employee = await EmployeeModel.findByIdAndDelete(req.params.id)
        if(!employee) {
            return res.status(404).json({ message: "Employee not found!"})
        }
        res.status(200).json({message: "Employee deleted!"})
    }catch(error){
        res.status(500).json({ message: error.message})
    }
};