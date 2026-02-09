import { Router } from "express";
import * as LS from "./author.service.js"; 

const authorRouter = Router();

authorRouter.post("/collection/logs", LS.createLogsCollection);

export default authorRouter;