import { useEffect, useState } from "react";
import { GlassLetters } from "./GlassLetters";

interface GlassLoaderProps {
    ready: boolean;
    onDone: () => void;
}

const MINIMUM_TIME = 1600;
const SLOW_SERVER_TIME = 4000;
const FADE_TIME = 450;

export function GlassLoader({ ready, onDone }: GlassLoaderProps) {
    const [minimumReached, setMinimumReached] = useState(false);
    const [serverIsSlow, setServerIsSlow] = useState(false);
    const [dismissed, setDismissed] = useState(false);
    const [finished, setFinished] = useState(false);
    const leaving = dismissed || (ready && minimumReached);

    useEffect(() => {
        const minimumTimer = setTimeout(() => setMinimumReached(true), MINIMUM_TIME);
        const slowTimer = setTimeout(() => setServerIsSlow(true), SLOW_SERVER_TIME);
        return () => {
            clearTimeout(minimumTimer);
            clearTimeout(slowTimer);
        };
    }, []);

    // onDone comes when the fade starts, so the page appears underneath it.
    useEffect(() => {
        if (!leaving) {
            return;
        }
        onDone();
        const fadeTimer = setTimeout(() => setFinished(true), FADE_TIME);
        return () => clearTimeout(fadeTimer);
    }, [leaving, onDone]);

    if (finished) {
        return null;
    }

    return (
        <div
            className={`fixed inset-0 z-90 flex flex-col items-center justify-center gap-7 bg-bg transition-opacity duration-450 ${leaving ? "pointer-events-none opacity-0" : ""}`}
        >
            <GlassLetters />
            <div aria-hidden="true" className="h-0.5 w-[min(220px,50vw)] bg-line">
                <div
                    className={`h-full origin-left bg-accent motion-safe:transition-transform motion-safe:duration-1600 motion-safe:ease-out motion-safe:starting:scale-x-0 ${leaving ? "scale-x-100" : "scale-x-90"}`}
                />
            </div>
            <p role="status" className="min-h-[1.65em] px-6 text-center font-mono text-[13px] text-muted">
                {serverIsSlow ? "Acordando o servidor…" : <span className="sr-only">Carregando currículo…</span>}
            </p>
            {!leaving && (
                <button
                    type="button"
                    aria-label="Pular abertura"
                    onClick={() => setDismissed(true)}
                    className="absolute inset-0 cursor-pointer focus-visible:-outline-offset-4"
                />
            )}
        </div>
    );
}
