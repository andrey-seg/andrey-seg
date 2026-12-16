import { IApiResponse } from "../types/IApiResponse";
import { IProfileDto } from "../types/IProfileDto";

const API_URL = import.meta.env.VITE_API_URL;

export async function getProfile(): Promise<IApiResponse<IProfileDto>> {
    try {
        const response = await fetch(`${API_URL}/profile`);
        return (await response.json()) as IApiResponse<IProfileDto>;
    } catch {
        return { success: false, error: "Could not reach the server" };
    }
}
