import EmployeeModel from "../models/employee.schema.js";

export const dashboard = async (req,res) => {
    try {
        const totalEmployees = await EmployeeModel.countDocuments();
        res.status(200).json({totalEmployees});

    }catch(error) {
        res.status(500).json({message: "Error in dashboard"});
    }
};