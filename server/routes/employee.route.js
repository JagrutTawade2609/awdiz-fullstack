import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js"
import { createEmployee, deleteEmployee, getEmployees, updateEmployee } from "../controllers/employee.controller.js";

const EmployeeRouter = Router();

EmployeeRouter.post("/", authMiddleware, createEmployee);
EmployeeRouter.get("/", authMiddleware, getEmployees);
EmployeeRouter.put("/:id", authMiddleware, updateEmployee);
EmployeeRouter.delete("/:id", authMiddleware, deleteEmployee);

export default EmployeeRouter;
