import mongoose, { Schema } from "mongoose";

const EmployeeSchema = new Schema(
  {
    name: { type: String, required: true },
    age: { type: Number, required: true},
    department: { type: String, required: true },
    salary: { type: Number, required: true },
    skills: [{type: String}],
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true }
  }
);

const EmployeeModel = mongoose.model("employee", EmployeeSchema);

export default EmployeeModel;