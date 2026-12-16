import { ProjectCategory } from "../enums/ProjectCategory";
import { IProfileDto } from "../interfaces/IProfileDto";

export function CreateProfileContent(): IProfileDto {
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
        experiences: [
            {
                id: "engine",
                role: "Programmer",
                company: null,
                location: "London",
                startMonth: "2026-06",
                endMonth: null,
                highlights: ["Wrote the first program."],
            },
            {
                id: "support",
                role: "Support",
                company: "Example Ltd",
                location: null,
                startMonth: "2025-03",
                endMonth: "2025-09",
                highlights: ["Helped users."],
            },
        ],
        education: [
            {
                id: "math",
                course: "Mathematics",
                institution: "University",
                startMonth: "2025-03",
                endMonth: "2027-12",
                inProgress: true,
            },
        ],
        certifications: [{ id: "cloud", title: "Cloud", issuer: "Academy" }],
        awards: [{ id: "finalist", title: "Finalist", issuer: "Institute" }],
        languages: [{ id: "english", name: "English", level: "Native" }],
        projects: [
            {
                id: "calculator",
                category: ProjectCategory.PERSONAL,
                title: "Calculator",
                stack: ["TypeScript"],
                highlights: ["Adds numbers."],
                liveUrl: "https://calculator.example.com",
                repositoryUrl: null,
            },
        ],
        skillGroups: [{ id: "languages", name: "Languages", skills: ["TypeScript"] }],
        technologies: [{ id: "typescript", name: "TypeScript", description: "JavaScript with types." }],
        softSkills: [{ id: "teamwork", title: "Teamwork", summary: "Works well with others.", details: null }],
    };
}
