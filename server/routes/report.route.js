import { Router } from "express";

import { dashboard } from "../controllers/report.controller.js";

const ReportRouter = Router();

ReportRouter.get("/dashboard", dashboard);

export default ReportRouter