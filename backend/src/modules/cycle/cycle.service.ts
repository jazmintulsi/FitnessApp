// Applies period business rules and performs period database operations.
import { prisma } from "../../lib/prisma";
import { HttpError } from "../../shared/errors/http-error";
import { calculateCycleOverview } from "./cycle.calculations";

type CreatePeriodInput = {
    startDate: string;
    endDate?: string | null;
};

type UpdatePeriodInput = {
    startDate?: string;
    endDate?: string | null;
};

function toDate(date: string): Date {
    return new Date(`${date}T00:00:00.000Z`);
}

function getTodayDateOnly(): string {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Pacific/Auckland",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date());
}

function validateNotFutureDate(
    date: string,
    message = "Period start date cannot be in the future",
) {
    if (date > getTodayDateOnly()) {
        throw new HttpError(400, message);
    }
}

async function checkPeriodOverlap(
    startDate: Date,
    endDate: Date | null,
    excludeId?: number,
) {
    const periods = await prisma.period.findMany({
        where: excludeId ? { id: { not: excludeId } } : {},
    });

    const hasOverlap = periods.some((period) => {
        const existingEnd = period.endDate;

        return (
            startDate <= (existingEnd ?? new Date(8640000000000000)) &&
            (endDate ?? new Date(8640000000000000)) >= period.startDate
        );
    });

    if (hasOverlap) {
        throw new HttpError(400, "This period overlaps with an existing period");
    }
}

export async function createPeriod(data: CreatePeriodInput) {
    validateNotFutureDate(data.startDate);
    if (data.endDate) {
        validateNotFutureDate(
            data.endDate,
            "Period end date cannot be in the future",
        );
    }

    const startDate = toDate(data.startDate);
    const endDate = data.endDate ? toDate(data.endDate) : null;

    await checkPeriodOverlap(startDate, endDate);

    return prisma.period.create({
        data: {
            startDate,
            endDate,
        },
    });
}

export async function getPeriods() {
    return prisma.period.findMany({
        orderBy: {
            startDate: "desc",
        },
    });
}

export async function updatePeriod(
    id: number,
    data: UpdatePeriodInput,
) {
    const existingPeriod = await prisma.period.findUnique({
        where: { id },
    });

    if (!existingPeriod) {
        throw new HttpError(404, "Period not found");
    }

    const startDate = data.startDate
        ? toDate(data.startDate)
        : existingPeriod.startDate;

    const endDate =
        data.endDate === undefined
            ? existingPeriod.endDate
            : data.endDate === null
                ? null
                : toDate(data.endDate);

    validateNotFutureDate(
        data.startDate ?? existingPeriod.startDate.toISOString().slice(0, 10),
    );
    if (endDate) {
        validateNotFutureDate(
            endDate.toISOString().slice(0, 10),
            "Period end date cannot be in the future",
        );
    }

    if (endDate && endDate < startDate) {
        throw new HttpError(400, "End date cannot be before start date");
    }

    await checkPeriodOverlap(startDate, endDate, id);

    return prisma.period.update({
        where: { id },
        data: {
            startDate,
            endDate,
        },
    });
}

export async function deletePeriod(id: number) {
    const existingPeriod = await prisma.period.findUnique({
        where: { id },
    });

    if (!existingPeriod) {
        throw new HttpError(404, "Period not found");
    }

    await prisma.period.delete({
        where: { id },
    });
}

export async function getCycleOverview() {
    const periods = await prisma.period.findMany({
        orderBy: {
            startDate: "asc",
        },
    });

    return calculateCycleOverview(periods);
}
