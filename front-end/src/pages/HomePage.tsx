import { useCallback, useState } from "react";
import { GlassLoader } from "../components/GlassLoader";
import { ProfileContent } from "../components/ProfileContent";
import { UserPointer } from "../components/UserPointer";
import { useProfile } from "../hooks/useProfile";

export function HomePage() {
    const { profile, loading, error, reload } = useProfile();
    const [loaderDone, setLoaderDone] = useState(false);
    const finishLoader = useCallback(() => setLoaderDone(true), []);

    // The content is only mounted now so that the name starts typing after the loader.
    return (
        <>
            {loaderDone && <ProfileContent profile={profile} loading={loading} error={error} onRetry={reload} />}
            <GlassLoader ready={!loading} onDone={finishLoader} />
            <UserPointer />
        </>
    );
}
