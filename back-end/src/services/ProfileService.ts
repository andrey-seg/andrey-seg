import { IApiResponse } from "../interfaces/IApiResponse";
import { IProfileDto } from "../interfaces/IProfileDto";
import { IProfileRepository } from "../interfaces/IProfileRepository";

export class ProfileService {

    private readonly __profileRepository: IProfileRepository;

    constructor(profileRepository: IProfileRepository) {
        this.__profileRepository = profileRepository;
    }

    async get(): Promise<IApiResponse<IProfileDto>> {
        try {
            const profile = await this.__profileRepository.get();
            if (!profile) {
                return { success: false, error: "Profile not found" };
            }

            return { success: true, data: profile.toDTO() };
        } catch (error) {
            return { success: false, error: (error as Error).message };
        }
    }
}
