import { createContainer } from "../container";
import { InMemoryProfileRepository } from "../repositories/in-memory/InMemoryProfileRepository";

describe("createContainer", () => {
    const originalDriver = process.env.REPOSITORY_DRIVER;

    afterEach(() => {
        if (originalDriver === undefined) {
            delete process.env.REPOSITORY_DRIVER;
        } else {
            process.env.REPOSITORY_DRIVER = originalDriver;
        }
    });

    it("uses the in-memory repository by default", () => {
        delete process.env.REPOSITORY_DRIVER;

        expect(createContainer().profileRepository).toBeInstanceOf(InMemoryProfileRepository);
    });

    it("rejects any other driver", () => {
        process.env.REPOSITORY_DRIVER = "postgres";

        expect(() => createContainer()).toThrow("REPOSITORY_DRIVER must be memory");
    });
});
