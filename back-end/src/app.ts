import cors from "cors";
import express, { Express } from "express";
import { ProfileController } from "./controllers/ProfileController";
import { IServices } from "./interfaces/IServices";
import { createProfileRoutes } from "./routes/ProfileRoutes";

// Without an explicit origin, cors would allow every site.
const DEFAULT_CORS_ORIGIN = "http://localhost:5173";

export function createApp(services: IServices): Express {
    const app = express();

    app.use(cors({ origin: process.env.CORS_ORIGIN ?? DEFAULT_CORS_ORIGIN }));
    app.use(express.json());

    app.get("/health", (_req, res) => {
        res.status(200).json({ success: true });
    });
    app.use("/profile", createProfileRoutes(new ProfileController(services.profileService)));

    return app;
}
