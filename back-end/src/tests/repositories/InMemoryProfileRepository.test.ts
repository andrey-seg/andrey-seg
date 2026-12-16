import { Profile } from "../../models/Profile";
import { InMemoryProfileRepository } from "../../repositories/in-memory/InMemoryProfileRepository";
import { CreateProfileContent } from "../CreateProfileContent";

describe("InMemoryProfileRepository", () => {
    it("returns null before anything is saved", async () => {
        expect(await new InMemoryProfileRepository().get()).toBeNull();
    });

    it("returns the saved profile", async () => {
        const repository = new InMemoryProfileRepository();
        const profile = new Profile(CreateProfileContent());

        await repository.save(profile);

        expect(await repository.get()).toBe(profile);
    });

    it("replaces the previous profile", async () => {
        const repository = new InMemoryProfileRepository();
        const replacement = new Profile({ ...CreateProfileContent(), firstName: "Grace" });

        await repository.save(new Profile(CreateProfileContent()));
        await repository.save(replacement);

        expect(await repository.get()).toBe(replacement);
    });
});
