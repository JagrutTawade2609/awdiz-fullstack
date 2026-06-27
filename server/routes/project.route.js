import { Router } from "express"
import { createProject, deleteProject, getProjects, updateProject } from "../controllers/project.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const ProjectRouter = Router(); 

ProjectRouter.post("/", authMiddleware, createProject);
ProjectRouter.get("/", authMiddleware, getProjects);
ProjectRouter.put("/:id", authMiddleware, updateProject);
ProjectRouter.delete("/:id", authMiddleware, deleteProject);

export default ProjectRouter;