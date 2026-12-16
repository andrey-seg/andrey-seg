import { IProfileDto } from "../types/IProfileDto";

export function CreateProfile(): IProfileDto {
    return {
        firstName: "Ada",
        lastName: "Lovelace",
        headline: "Developer",
        location: "London",
        about: "Writes programs.",
        nextGoals: "Learn more.",
        contact: {
            email: "ada@example.com",
            phone: "(00) 00000-0000",
            location: "London, UK",
            linkedinUrl: "https://linkedin.com/in/ada",
            githubUrl: "https://github.com/ada",
        },
        experiences: [],
        education: [],
        certifications: [],
        awards: [],
        languages: [],
        projects: [],
        skillGroups: [],
        technologies: [],
        softSkills: [],
    };
}
