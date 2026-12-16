import { Request, Response } from "express";
import { ProfileService } from "../services/ProfileService";

export class ProfileController {

    private readonly __profileService: ProfileService;

    constructor(profileService: ProfileService) {
        this.__profileService = profileService;
    }

    get = async (_req: Request, res: Response): Promise<void> => {
        const result = await this.__profileService.get();
        res.status(result.success ? 200 : 400).json(result);
    };
}
