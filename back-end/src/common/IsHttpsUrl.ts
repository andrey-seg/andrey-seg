const HTTPS_URL_PATTERN = /^https:\/\/[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/;

export function IsHttpsUrl(value: string): boolean {
    return HTTPS_URL_PATTERN.test(value);
}
