import { IProfileDto } from "../../interfaces/IProfileDto";
import { Profile } from "../../models/Profile";
import { CreateProfileContent } from "../CreateProfileContent";

describe("Profile", () => {
    it("returns the same content it was created with", () => {
        expect(new Profile(CreateProfileContent()).toDTO()).toEqual(CreateProfileContent());
    });

    it("accepts empty lists", () => {
        const content: IProfileDto = { ...CreateProfileContent(), experiences: [], projects: [], softSkills: [] };

        expect(new Profile(content).toDTO().projects).toEqual([]);
    });

    it("is not affected by later changes to the original content", () => {
        const content = CreateProfileContent();
        const profile = new Profile(content);

        content.contact.phone = "changed";
        content.projects[0].stack.push("changed");
        content.experiences.pop();

        expect(profile.toDTO()).toEqual(CreateProfileContent());
    });

    it("is not affected by changes to a returned DTO", () => {
        const profile = new Profile(CreateProfileContent());
        const dto = profile.toDTO();

        dto.contact.phone = "changed";
        dto.projects[0].stack.push("changed");
        dto.experiences.pop();

        expect(profile.toDTO()).toEqual(CreateProfileContent());
    });

    it.each<[string, (content: IProfileDto) => void, string]>([
        ["blank first name", (c) => { c.firstName = "  "; }, "First name must not be empty"],
        ["invalid email", (c) => { c.contact.email = "ada"; }, "Contact email must be valid"],
        ["LinkedIn URL without https", (c) => { c.contact.linkedinUrl = "http://linkedin.com/in/ada"; }, "LinkedIn URL must be a valid https URL"],
        ["blank experience company", (c) => { c.experiences[1].company = ""; }, "Experience company must not be empty"],
        ["experience start in the wrong format", (c) => { c.experiences[0].startMonth = "06/2026"; }, "Experience start must be a month in the format YYYY-MM"],
        ["experience ending before it starts", (c) => { c.experiences[1].endMonth = "2025-02"; }, "End month must not be before start month"],
        ["blank experience highlight", (c) => { c.experiences[0].highlights.push(""); }, "Experience highlight must not be empty"],
        ["education ending before it starts", (c) => { c.education[0].endMonth = "2024-12"; }, "End month must not be before start month"],
        ["blank certification issuer", (c) => { c.certifications[0].issuer = ""; }, "Certification issuer must not be empty"],
        ["blank award title", (c) => { c.awards[0].title = ""; }, "Award title must not be empty"],
        ["blank language level", (c) => { c.languages[0].level = ""; }, "Language level must not be empty"],
        ["invalid project live URL", (c) => { c.projects[0].liveUrl = "javascript:alert(1)"; }, "Project live URL must be a valid https URL"],
        ["invalid project repository URL", (c) => { c.projects[0].repositoryUrl = "github.com/ada"; }, "Project repository URL must be a valid https URL"],
        ["repeated project ids", (c) => { c.projects.push({ ...c.projects[0] }); }, "Project ids must be unique"],
        ["blank skill", (c) => { c.skillGroups[0].skills.push(" "); }, "Skill must not be empty"],
        ["blank technology description", (c) => { c.technologies[0].description = ""; }, "Technology description must not be empty"],
        ["blank soft skill details", (c) => { c.softSkills[0].details = ""; }, "Soft skill details must not be empty"],
    ])("rejects %s", (_case, change, message) => {
        const content = CreateProfileContent();
        change(content);

        expect(() => new Profile(content)).toThrow(message);
    });
});
