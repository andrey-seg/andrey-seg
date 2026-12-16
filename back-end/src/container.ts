import { IContainer } from "./interfaces/IContainer";
import { IProfileRepository } from "./interfaces/IProfileRepository";
import { InMemoryProfileRepository } from "./repositories/in-memory/InMemoryProfileRepository";
import { ProfileService } from "./services/ProfileService";

const DEFAULT_DRIVER = "memory";

function createProfileRepository(): IProfileRepository {
    const driver = process.env.REPOSITORY_DRIVER ?? DEFAULT_DRIVER;
    if (driver !== "memory") {
        throw new Error("REPOSITORY_DRIVER must be memory");
    }
    return new InMemoryProfileRepository();
}

export function createContainer(): IContainer {
    const profileRepository = createProfileRepository();

    return {
        profileRepository,
        services: {
            profileService: new ProfileService(profileRepository),
        },
    };
}
