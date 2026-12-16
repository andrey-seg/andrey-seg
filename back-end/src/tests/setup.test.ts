import express from "express";
import request from "supertest";

describe("back-end setup", () => {
    it("runs TypeScript tests against an Express app", async () => {
        const app = express();
        app.get("/ping", (_req, res) => {
            res.json({ success: true });
        });

        const response = await request(app).get("/ping");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({ success: true });
    });
});
