import { existsSync } from "node:fs";
import { createApp } from "./app";
import { createContainer } from "./container";
import { ensureProfile } from "./seed";

const ENV_FILE = ".env";
const DEFAULT_PORT = "3333";

async function start(): Promise<void> {
    // On the hosting service the variables already exist and there is no .env file.
    if (existsSync(ENV_FILE)) {
        process.loadEnvFile(ENV_FILE);
    }

    const container = createContainer();
    await ensureProfile(container.profileRepository);

    const port = process.env.PORT ?? DEFAULT_PORT;
    createApp(container.services).listen(port, (error) => {
        if (error) {
            throw error;
        }
        console.log(`Server running on port ${port}`);
    });
}

start().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
