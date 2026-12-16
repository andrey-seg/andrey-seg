import { IProfileRepository } from "../../interfaces/IProfileRepository";
import { Profile } from "../../models/Profile";

export class InMemoryProfileRepository implements IProfileRepository {

    private __profile: Profile | null = null;

    async get(): Promise<Profile | null> {
        return this.__profile;
    }

    async save(profile: Profile): Promise<Profile> {
        this.__profile = profile;
        return profile;
    }
}
