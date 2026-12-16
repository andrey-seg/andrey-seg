export interface IExperienceDto {
    id: string;
    role: string;
    company: string | null;
    location: string | null;
    startMonth: string;
    endMonth: string | null;
    highlights: string[];
}
