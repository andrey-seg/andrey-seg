import { useProfile } from "../hooks/useProfile";

export function HomePage() {
    const { profile, loading, error, reload } = useProfile();

    if (loading) {
        return (
            <main className="p-6">
                <p role="status" className="font-mono text-sm text-muted">Carregando currículo…</p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="flex flex-col items-start gap-4 p-6">
                <p role="alert">Não foi possível carregar o currículo.</p>
                <button
                    type="button"
                    onClick={reload}
                    className="min-h-12 cursor-pointer rounded-xs border border-accent bg-accent px-5 font-mono text-sm font-bold text-bg hover:border-accent2 hover:bg-accent2"
                >
                    Tentar de novo
                </button>
            </main>
        );
    }

    if (!profile) {
        return (
            <main className="p-6">
                <p>O currículo ainda não tem conteúdo.</p>
            </main>
        );
    }

    return (
        <main className="flex flex-col gap-4 p-6">
            <h1 className="font-display text-5xl font-bold">
                {profile.firstName} <span className="text-accent">{profile.lastName}</span>
            </h1>
            <p className="font-mono text-sm text-accent2">{profile.headline}</p>
            <p className="text-muted">{profile.location}</p>
        </main>
    );
}
