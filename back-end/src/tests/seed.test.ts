import { ProjectCategory } from "../enums/ProjectCategory";
import { InMemoryProfileRepository } from "../repositories/in-memory/InMemoryProfileRepository";
import { ensureProfile } from "../seed";

describe("ensureProfile", () => {
    it("saves the owner's profile, which passes every validation", async () => {
        const repository = new InMemoryProfileRepository();

        await ensureProfile(repository);

        const dto = (await repository.get())?.toDTO();
        expect(dto?.firstName).toBe("Andrey");
        expect(dto?.experiences).toHaveLength(4);
        expect(dto?.projects.filter((project) => project.category === ProjectCategory.PERSONAL)).toHaveLength(4);
        expect(dto?.projects.filter((project) => project.category === ProjectCategory.ACADEMIC)).toHaveLength(3);
        expect(dto?.technologies).toHaveLength(14);
    });

    it("keeps the existing profile when it runs twice", async () => {
        const repository = new InMemoryProfileRepository();
        await ensureProfile(repository);
        const first = await repository.get();

        await ensureProfile(repository);

        expect(await repository.get()).toBe(first);
    });
});
