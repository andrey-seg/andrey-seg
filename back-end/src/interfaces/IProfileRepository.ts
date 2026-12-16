import { Profile } from "../models/Profile";

export interface IProfileRepository {
    get(): Promise<Profile | null>;
    save(profile: Profile): Promise<Profile>;
}
