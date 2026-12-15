// Calculates cycle statistics, estimated phases, and predicted dates from period records.
type PeriodRecord = {
    startDate: Date;
    endDate: Date | null;
};

export type CyclePhase =
    | "menstrual"
    | "follicular"
    | "ovulation"
    | "luteal";

function toDateOnly(date: Date): string {
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setUTCDate(result.getUTCDate() + days);
    return result;
}

function daysBetween(start: Date, end: Date): number {
    const startUtc = Date.UTC(
        start.getUTCFullYear(),
        start.getUTCMonth(),
        start.getUTCDate(),
    );

    const endUtc = Date.UTC(
        end.getUTCFullYear(),
        end.getUTCMonth(),
        end.getUTCDate(),
    );

    return Math.round((endUtc - startUtc) / 86400000);
}

export function calculateCycleOverview(
    periods: PeriodRecord[],
    today: Date = new Date(),
) {
    const sortedPeriods = [...periods].sort(
        (a, b) => a.startDate.getTime() - b.startDate.getTime(),
    );

    const latestPeriod = sortedPeriods.at(-1);

    if (!latestPeriod) {
        return {
            cycleDay: null,
            averageCycleLength: null,
            averagePeriodLength: null,
            currentPhase: null,
            nextPeriodDate: null,
            ovulationDate: null,
            predictionsAvailable: false,
        };
    }

    // Calculate cycle lengths using the difference
    // between consecutive period start dates.
    const cycleLengths: number[] = [];

    for (let i = 1; i < sortedPeriods.length; i++) {
        const previous = sortedPeriods[i - 1];
        const current = sortedPeriods[i];

        if (!previous || !current) {
            continue;
        }

        cycleLengths.push(
            daysBetween(previous.startDate, current.startDate),
        );
    }

    const averageCycleLength =
        cycleLengths.length > 0
            ? Math.round(
                cycleLengths.reduce((sum, length) => sum + length, 0) /
                cycleLengths.length,
            )
            : null;

    // Period length includes both the start and end dates.
    const periodLengths = sortedPeriods
        .filter((period) => period.endDate !== null)
        .map((period) =>
            daysBetween(period.startDate, period.endDate!) + 1,
        );

    const averagePeriodLength =
        periodLengths.length > 0
            ? Math.round(
                periodLengths.reduce((sum, length) => sum + length, 0) /
                periodLengths.length,
            )
            : null;

    const cycleDay = daysBetween(latestPeriod.startDate, today) + 1;

    let currentPhase: CyclePhase | null = null;
    let nextPeriodDate: string | null = null;
    let ovulationDate: string | null = null;

    if (cycleDay >= 1) {
        // Use the actual end date if this is an ongoing period.
        const isCurrentlyMenstruating =
            latestPeriod.endDate === null ||
            today <= latestPeriod.endDate;

        if (isCurrentlyMenstruating) {
            currentPhase = "menstrual";
        } else if (
            averagePeriodLength !== null &&
            cycleDay <= averagePeriodLength
        ) {
            currentPhase = "menstrual";
        }

        if (averageCycleLength !== null) {
            const predictedNextPeriod = addDays(
                latestPeriod.startDate,
                averageCycleLength,
            );

            const predictedOvulation = addDays(
                predictedNextPeriod,
                -14,
            );

            nextPeriodDate = toDateOnly(predictedNextPeriod);
            ovulationDate = toDateOnly(predictedOvulation);

            const estimatedOvulationDay =
                averageCycleLength - 14 + 1;

            if (currentPhase === null) {
                if (
                    cycleDay >= estimatedOvulationDay - 1 &&
                    cycleDay <= estimatedOvulationDay + 1
                ) {
                    currentPhase = "ovulation";
                } else if (cycleDay < estimatedOvulationDay - 1) {
                    currentPhase = "follicular";
                } else {
                    currentPhase = "luteal";
                }
            }
        } else if (currentPhase === null && averagePeriodLength !== null) {
            currentPhase = "follicular";
        }
    }

    return {
        cycleDay: cycleDay >= 1 ? cycleDay : null,
        averageCycleLength,
        averagePeriodLength,
        currentPhase,
        nextPeriodDate,
        ovulationDate,
        predictionsAvailable: averageCycleLength !== null,
    };
}
