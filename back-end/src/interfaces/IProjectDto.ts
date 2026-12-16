import { ProjectCategory } from "../enums/ProjectCategory";

export interface IProjectDto {
    id: string;
    category: ProjectCategory;
    title: string;
    stack: string[];
    highlights: string[];
    liveUrl: string | null;
    repositoryUrl: string | null;
}
