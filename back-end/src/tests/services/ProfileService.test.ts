import { IProfileRepository } from "../../interfaces/IProfileRepository";
import { Profile } from "../../models/Profile";
import { ProfileService } from "../../services/ProfileService";
import { CreateProfileContent } from "../CreateProfileContent";

describe("ProfileService", () => {
    let repository: jest.Mocked<IProfileRepository>;
    let service: ProfileService;

    beforeEach(() => {
        repository = { get: jest.fn(), save: jest.fn() };
        service = new ProfileService(repository);
    });

    it("returns the profile as a DTO", async () => {
        repository.get.mockResolvedValue(new Profile(CreateProfileContent()));

        const result = await service.get();

        expect(result).toEqual({ success: true, data: CreateProfileContent() });
        expect(result.data).not.toBeInstanceOf(Profile);
    });

    it("fails when there is no profile", async () => {
        repository.get.mockResolvedValue(null);

        expect(await service.get()).toEqual({ success: false, error: "Profile not found" });
    });

    it("turns repository errors into a failed response", async () => {
        repository.get.mockRejectedValue(new Error("Connection lost"));

        expect(await service.get()).toEqual({ success: false, error: "Connection lost" });
    });
});
