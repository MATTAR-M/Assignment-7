import { Router } from "express";
import * as LS from "./log.service.js";

const logRouter = Router();

logRouter.post("/logs/capped", LS.createCappedLogs);
logRouter.post("/logs", LS.insertLog);
export default logRouter;