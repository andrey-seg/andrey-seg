import { useCallback, useEffect, useState } from "react";
import { getProfile } from "../services/profileService";
import { IProfileDto } from "../types/IProfileDto";

export function useProfile() {
    const [profile, setProfile] = useState<IProfileDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        const result = await getProfile();
        if (result.success) {
            setProfile(result.data ?? null);
        } else {
            setError(result.error ?? "Unexpected error");
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    return { profile, loading, error, reload: load };
}
