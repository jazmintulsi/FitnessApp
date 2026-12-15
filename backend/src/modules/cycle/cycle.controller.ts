// Handles cycle HTTP requests, validates inputs, calls the service, and sends responses.
import type { Request, Response } from "express";
import {
    createPeriodSchema,
    updatePeriodSchema,
} from "./cycle.schema";
import * as cycleService from "./cycle.service";
import { HttpError } from "../../shared/errors/http-error";

export async function createPeriod(req: Request, res: Response) {
    const data = createPeriodSchema.parse(req.body);
    const period = await cycleService.createPeriod(data);

    res.status(201).json(period);
}

export async function getPeriods(_req: Request, res: Response) {
    const periods = await cycleService.getPeriods();

    res.status(200).json(periods);
}

export async function updatePeriod(req: Request, res: Response) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, "Invalid period ID");
    }

    const data = updatePeriodSchema.parse(req.body);
    const period = await cycleService.updatePeriod(id, data);

    res.status(200).json(period);
}

export async function deletePeriod(req: Request, res: Response) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, "Invalid period ID");
    }

    await cycleService.deletePeriod(id);

    res.status(204).send();
}

export async function getCycleOverview(_req: Request, res: Response) {
    const overview = await cycleService.getCycleOverview();

    res.status(200).json(overview);
}
