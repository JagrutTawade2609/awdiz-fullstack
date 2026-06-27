import mongoose, { Schema } from "mongoose";

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    budget: { type: Number, required: true },
    employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "employee", required: true},
    status: { type: String, enum: ["pending", "completed"], default: "pending"}
  },
  {
    timestamps: true
  }
);

const ProjectModel = mongoose.model("project", ProjectSchema);

export default ProjectModel;