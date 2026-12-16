import { HasUniqueIds } from "../common/HasUniqueIds";
import { IsFilledString } from "../common/IsFilledString";
import { IsHttpsUrl } from "../common/IsHttpsUrl";
import { IsValidEmail } from "../common/IsValidEmail";
import { IsValidMonth } from "../common/IsValidMonth";
import { ProjectCategory } from "../enums/ProjectCategory";
import { IAwardDto } from "../interfaces/IAwardDto";
import { ICertificationDto } from "../interfaces/ICertificationDto";
import { IContactDto } from "../interfaces/IContactDto";
import { IEducationDto } from "../interfaces/IEducationDto";
import { IExperienceDto } from "../interfaces/IExperienceDto";
import { ILanguageDto } from "../interfaces/ILanguageDto";
import { IProfileDto } from "../interfaces/IProfileDto";
import { IProjectDto } from "../interfaces/IProjectDto";
import { ISkillGroupDto } from "../interfaces/ISkillGroupDto";
import { ISoftSkillDto } from "../interfaces/ISoftSkillDto";
import { ITechnologyDto } from "../interfaces/ITechnologyDto";

export class Profile {

    private readonly __firstName: string;
    private readonly __lastName: string;
    private readonly __headline: string;
    private readonly __location: string;
    private readonly __about: string;
    private readonly __nextGoals: string;
    private readonly __contact: IContactDto;
    private readonly __experiences: readonly IExperienceDto[];
    private readonly __education: readonly IEducationDto[];
    private readonly __certifications: readonly ICertificationDto[];
    private readonly __awards: readonly IAwardDto[];
    private readonly __languages: readonly ILanguageDto[];
    private readonly __projects: readonly IProjectDto[];
    private readonly __skillGroups: readonly ISkillGroupDto[];
    private readonly __technologies: readonly ITechnologyDto[];
    private readonly __softSkills: readonly ISoftSkillDto[];

    constructor(content: IProfileDto) {

        Profile.validateText(content.firstName, "First name");
        Profile.validateText(content.lastName, "Last name");
        Profile.validateText(content.headline, "Headline");
        Profile.validateText(content.location, "Location");
        Profile.validateText(content.about, "About");
        Profile.validateText(content.nextGoals, "Next goals");
        Profile.validateContact(content.contact);
        Profile.validateExperiences(content.experiences);
        Profile.validateEducation(content.education);
        Profile.validateCertifications(content.certifications);
        Profile.validateAwards(content.awards);
        Profile.validateLanguages(content.languages);
        Profile.validateProjects(content.projects);
        Profile.validateSkillGroups(content.skillGroups);
        Profile.validateTechnologies(content.technologies);
        Profile.validateSoftSkills(content.softSkills);

        // structuredClone also copies the lists inside each item (highlights, stack, skills),
        // which [...list] alone would keep sharing with the caller.
        this.__firstName = content.firstName;
        this.__lastName = content.lastName;
        this.__headline = content.headline;
        this.__location = content.location;
        this.__about = content.about;
        this.__nextGoals = content.nextGoals;
        this.__contact = { ...content.contact };
        this.__experiences = structuredClone(content.experiences);
        this.__education = structuredClone(content.education);
        this.__certifications = structuredClone(content.certifications);
        this.__awards = structuredClone(content.awards);
        this.__languages = structuredClone(content.languages);
        this.__projects = structuredClone(content.projects);
        this.__skillGroups = structuredClone(content.skillGroups);
        this.__technologies = structuredClone(content.technologies);
        this.__softSkills = structuredClone(content.softSkills);
    }

    // ---------- validações de campo ----------

    private static validateText(value: unknown, field: string): void {
        if (!IsFilledString(value)) {
            throw new Error(`${field} must not be empty`);
        }
    }

    private static validateTextList(values: readonly unknown[], field: string): void {
        for (const value of values) {
            Profile.validateText(value, field);
        }
    }

    private static validateMonth(value: unknown, field: string): void {
        if (typeof value !== "string" || !IsValidMonth(value)) {
            throw new Error(`${field} must be a month in the format YYYY-MM`);
        }
    }

    private static validatePeriod(startMonth: string, endMonth: string): void {
        // YYYY-MM sorts alphabetically in the same order as in time.
        if (endMonth < startMonth) {
            throw new Error("End month must not be before start month");
        }
    }

    private static validateUrl(value: unknown, field: string): void {
        if (typeof value !== "string" || !IsHttpsUrl(value)) {
            throw new Error(`${field} must be a valid https URL`);
        }
    }

    private static validateIds(items: readonly { id: string }[], listName: string): void {
        for (const item of items) {
            Profile.validateText(item.id, `${listName} id`);
        }
        if (!HasUniqueIds(items)) {
            throw new Error(`${listName} ids must be unique`);
        }
    }

    // ---------- validações de seção ----------

    private static validateContact(contact: IContactDto): void {
        if (typeof contact.email !== "string" || !IsValidEmail(contact.email)) {
            throw new Error("Contact email must be valid");
        }
        Profile.validateText(contact.phone, "Contact phone");
        Profile.validateText(contact.location, "Contact location");
        Profile.validateUrl(contact.linkedinUrl, "LinkedIn URL");
        Profile.validateUrl(contact.githubUrl, "GitHub URL");
    }

    private static validateExperiences(experiences: readonly IExperienceDto[]): void {
        Profile.validateIds(experiences, "Experience");
        for (const experience of experiences) {
            Profile.validateText(experience.role, "Experience role");
            if (experience.company !== null) {
                Profile.validateText(experience.company, "Experience company");
            }
            if (experience.location !== null) {
                Profile.validateText(experience.location, "Experience location");
            }
            Profile.validateMonth(experience.startMonth, "Experience start");
            if (experience.endMonth !== null) {
                Profile.validateMonth(experience.endMonth, "Experience end");
                Profile.validatePeriod(experience.startMonth, experience.endMonth);
            }
            Profile.validateTextList(experience.highlights, "Experience highlight");
        }
    }

    private static validateEducation(education: readonly IEducationDto[]): void {
        Profile.validateIds(education, "Education");
        for (const item of education) {
            Profile.validateText(item.course, "Education course");
            Profile.validateText(item.institution, "Education institution");
            Profile.validateMonth(item.startMonth, "Education start");
            Profile.validateMonth(item.endMonth, "Education end");
            Profile.validatePeriod(item.startMonth, item.endMonth);
        }
    }

    private static validateCertifications(certifications: readonly ICertificationDto[]): void {
        Profile.validateIds(certifications, "Certification");
        for (const certification of certifications) {
            Profile.validateText(certification.title, "Certification title");
            Profile.validateText(certification.issuer, "Certification issuer");
        }
    }

    private static validateAwards(awards: readonly IAwardDto[]): void {
        Profile.validateIds(awards, "Award");
        for (const award of awards) {
            Profile.validateText(award.title, "Award title");
            Profile.validateText(award.issuer, "Award issuer");
        }
    }

    private static validateLanguages(languages: readonly ILanguageDto[]): void {
        Profile.validateIds(languages, "Language");
        for (const language of languages) {
            Profile.validateText(language.name, "Language name");
            Profile.validateText(language.level, "Language level");
        }
    }

    private static validateProjects(projects: readonly IProjectDto[]): void {
        Profile.validateIds(projects, "Project");
        for (const project of projects) {
            if (!Object.values(ProjectCategory).includes(project.category)) {
                throw new Error("Project category must be PERSONAL or ACADEMIC");
            }
            Profile.validateText(project.title, "Project title");
            Profile.validateTextList(project.stack, "Project stack item");
            Profile.validateTextList(project.highlights, "Project highlight");
            if (project.liveUrl !== null) {
                Profile.validateUrl(project.liveUrl, "Project live URL");
            }
            if (project.repositoryUrl !== null) {
                Profile.validateUrl(project.repositoryUrl, "Project repository URL");
            }
        }
    }

    private static validateSkillGroups(skillGroups: readonly ISkillGroupDto[]): void {
        Profile.validateIds(skillGroups, "Skill group");
        for (const group of skillGroups) {
            Profile.validateText(group.name, "Skill group name");
            Profile.validateTextList(group.skills, "Skill");
        }
    }

    private static validateTechnologies(technologies: readonly ITechnologyDto[]): void {
        Profile.validateIds(technologies, "Technology");
        for (const technology of technologies) {
            Profile.validateText(technology.name, "Technology name");
            Profile.validateText(technology.description, "Technology description");
        }
    }

    private static validateSoftSkills(softSkills: readonly ISoftSkillDto[]): void {
        Profile.validateIds(softSkills, "Soft skill");
        for (const softSkill of softSkills) {
            Profile.validateText(softSkill.title, "Soft skill title");
            Profile.validateText(softSkill.summary, "Soft skill summary");
            if (softSkill.details !== null) {
                Profile.validateText(softSkill.details, "Soft skill details");
            }
        }
    }

    // ---------- conversões ----------

    toDTO(): IProfileDto {
        return {
            firstName: this.__firstName,
            lastName: this.__lastName,
            headline: this.__headline,
            location: this.__location,
            about: this.__about,
            nextGoals: this.__nextGoals,
            contact: { ...this.__contact },
            experiences: structuredClone([...this.__experiences]),
            education: structuredClone([...this.__education]),
            certifications: structuredClone([...this.__certifications]),
            awards: structuredClone([...this.__awards]),
            languages: structuredClone([...this.__languages]),
            projects: structuredClone([...this.__projects]),
            skillGroups: structuredClone([...this.__skillGroups]),
            technologies: structuredClone([...this.__technologies]),
            softSkills: structuredClone([...this.__softSkills]),
        };
    }
}
