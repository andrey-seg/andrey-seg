export function formatMonth(month: string): string {
    const [year, monthNumber] = month.split("-");
    return `${monthNumber}/${year}`;
}
