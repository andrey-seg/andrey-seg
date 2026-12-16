import { Express } from "express";
import request from "supertest";
import { createApp } from "../../app";
import { Profile } from "../../models/Profile";
import { InMemoryProfileRepository } from "../../repositories/in-memory/InMemoryProfileRepository";
import { ProfileService } from "../../services/ProfileService";
import { CreateProfileContent } from "../CreateProfileContent";

const ALLOWED_ORIGIN = "https://site.example.com";

describe("API routes", () => {
    const originalOrigin = process.env.CORS_ORIGIN;
    let repository: InMemoryProfileRepository;
    let app: Express;

    beforeEach(() => {
        process.env.CORS_ORIGIN = ALLOWED_ORIGIN;
        repository = new InMemoryProfileRepository();
        app = createApp({ profileService: new ProfileService(repository) });
    });

    afterEach(() => {
        if (originalOrigin === undefined) {
            delete process.env.CORS_ORIGIN;
        } else {
            process.env.CORS_ORIGIN = originalOrigin;
        }
    });

    it("GET /health answers 200", async () => {
        const response = await request(app).get("/health");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({ success: true });
    });

    it("GET /profile answers 200 with the profile", async () => {
        await repository.save(new Profile(CreateProfileContent()));

        const response = await request(app).get("/profile");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({ success: true, data: CreateProfileContent() });
    });

    it("GET /profile answers 400 when there is no profile", async () => {
        const response = await request(app).get("/profile");

        expect(response.status).toBe(400);
        expect(response.body).toEqual({ success: false, error: "Profile not found" });
    });

    it("allows only the configured origin", async () => {
        const response = await request(app).get("/health").set("Origin", "https://other.example.com");

        expect(response.headers["access-control-allow-origin"]).toBe(ALLOWED_ORIGIN);
    });

    it.each(["post", "put", "delete"] as const)("does not accept %s on /profile", async (method) => {
        const response = await request(app)[method]("/profile");

        expect(response.status).toBe(404);
    });
});
