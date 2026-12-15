// Defines Zod validation rules for creating and updating period records.
import { z } from "zod";

export const createPeriodSchema = z
    .object({
        startDate: z.iso.date(),
        endDate: z.iso.date().nullable().optional(),
    })
    .refine(
        (data) =>
            !data.endDate || data.endDate >= data.startDate,
        {
            message: "End date cannot be before start date",
            path: ["endDate"],
        },
    );

export const updatePeriodSchema = z
    .object({
        startDate: z.iso.date().optional(),
        endDate: z.iso.date().nullable().optional(),
    })
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: "At least one field must be provided",
        },
    );
