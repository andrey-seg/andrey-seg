import { Router } from "express";
import { ProfileController } from "../controllers/ProfileController";

export function createProfileRoutes(controller: ProfileController): Router {
    const router = Router();
    router.get("/", controller.get);
    return router;
}
