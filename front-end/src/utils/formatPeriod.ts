import { formatMonth } from "./formatMonth";

export function formatPeriod(startMonth: string, endMonth: string | null): string {
    const end = endMonth === null ? "atual" : formatMonth(endMonth);
    return `${formatMonth(startMonth)} – ${end}`;
}
