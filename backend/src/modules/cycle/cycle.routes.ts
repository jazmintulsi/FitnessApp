// Maps cycle API endpoints to their controller handlers.
import { Router } from "express";
import * as cycleController from "./cycle.controller";

const router = Router();

router.get("/periods", cycleController.getPeriods);
router.post("/periods", cycleController.createPeriod);
router.patch("/periods/:id", cycleController.updatePeriod);
router.delete("/periods/:id", cycleController.deletePeriod);

router.get("/overview", cycleController.getCycleOverview);

export default router;
