import { IAwardDto } from "./IAwardDto";
import { ICertificationDto } from "./ICertificationDto";
import { IContactDto } from "./IContactDto";
import { IEducationDto } from "./IEducationDto";
import { IExperienceDto } from "./IExperienceDto";
import { ILanguageDto } from "./ILanguageDto";
import { IProjectDto } from "./IProjectDto";
import { ISkillGroupDto } from "./ISkillGroupDto";
import { ISoftSkillDto } from "./ISoftSkillDto";
import { ITechnologyDto } from "./ITechnologyDto";

export interface IProfileDto {
    firstName: string;
    lastName: string;
    headline: string;
    location: string;
    about: string;
    nextGoals: string;
    contact: IContactDto;
    experiences: IExperienceDto[];
    education: IEducationDto[];
    certifications: ICertificationDto[];
    awards: IAwardDto[];
    languages: ILanguageDto[];
    projects: IProjectDto[];
    skillGroups: ISkillGroupDto[];
    technologies: ITechnologyDto[];
    softSkills: ISoftSkillDto[];
}
