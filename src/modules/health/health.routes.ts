import { Router } from "express";
import healthController from "./health.controller";

const router = Router();

router.get("/", healthController.getHealthStatus);

export default router;