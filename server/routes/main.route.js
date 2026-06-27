import { Router } from "express";
import AuthRouter from "./auth.route.js";
import EmployeeRouter from "./employee.route.js";
import ProjectRouter from "./project.route.js";
import ReportRouter from "./report.route.js";

const MainRouter = Router();
MainRouter.use('/auth', AuthRouter);
MainRouter.use('/employees', EmployeeRouter)
MainRouter.use('/projects',ProjectRouter)
MainRouter.use('/report',ReportRouter)

export default MainRouter