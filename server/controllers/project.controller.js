import ProjectModel from "../models/project.schema.js";

export const createProject = async (req,res) => {
    try {
        const { title, description, budget, employeeId, status } = req.body
        if (!title || !description || !budget || !employeeId || !status){
            return res.status(400).json({ message: "All fields are required!"})
        }
        const project = new ProjectModel({
            title: title,
            description: description,
            budget: budget,
            employeeId: employeeId,
            status: status
        })
        await project.save();
        res.status(200).json({message: "Project created successfully",project})
    }catch(error){
        res.status(500).json({message: "Error creating project",error: error.message})
    }
}


export const getProjects = async (req,res) => {
    try {
        const projects = await ProjectModel.find().populate("employeeId")
        res.status(200).json({message: "Projects fetched",projects})
    }catch(error){
        res.status(500).json({message: "No Projects Found"})
    }
}

export const updateProject = async (req,res) => {
    try {
        const project = await ProjectModel.findByIdAndUpdate(req.params.id,req.body,{ new: true })
        if (!project) {
            return res.status(404).json({message: "Project not found!"})
        }
        res.status(200).json({message: "Project updated!",project})
    }catch(error) {
        res.status(500).json({message: "Update Failed!"})
    }
}

export const deleteProject = async (req,res) => {
    try {
        const project = await ProjectModel.findByIdAndDelete(req.params.id)
        if (!project) {
            return res.status(404).json({message: "Project not found!"})
        }
        res.status(200).json({message: "Project deleted!"})
    } catch (error) {
        res.status(500).json({message: "Project not deleted!"})
    }
}