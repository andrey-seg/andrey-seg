const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

export function IsValidMonth(value: string): boolean {
    return MONTH_PATTERN.test(value);
}
