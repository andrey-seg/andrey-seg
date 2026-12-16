import { AboutSection } from "../components/AboutSection";
import { ContactFooter } from "../components/ContactFooter";
import { ExperienceSection } from "../components/ExperienceSection";
import { HeroSection } from "../components/HeroSection";
import { ProfileSidebar } from "../components/ProfileSidebar";
import { ProjectsSection } from "../components/ProjectsSection";
import { SoftSkillsSection } from "../components/SoftSkillsSection";
import { TechnologiesSection } from "../components/TechnologiesSection";
import { useProfile } from "../hooks/useProfile";

// The owner has not provided the PDF yet. When public/curriculo-andrey-segobia.pdf exists, use:
// `${import.meta.env.BASE_URL}curriculo-andrey-segobia.pdf`
const RESUME_URL: string | null = null;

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
        <>
            <HeroSection
                firstName={profile.firstName}
                lastName={profile.lastName}
                headline={profile.headline}
                location={profile.location}
            />
            <main>
                <AboutSection about={profile.about} />
                <div className="lg:flex">
                    <div className="min-w-0 flex-1">
                        <ExperienceSection experiences={profile.experiences} />
                    </div>
                    <ProfileSidebar
                        education={profile.education}
                        certifications={profile.certifications}
                        awards={profile.awards}
                        languages={profile.languages}
                    />
                </div>
                <ProjectsSection projects={profile.projects} />
                <TechnologiesSection technologies={profile.technologies} skillGroups={profile.skillGroups} />
                <SoftSkillsSection softSkills={profile.softSkills} nextGoals={profile.nextGoals} />
            </main>
            <ContactFooter contact={profile.contact} resumeUrl={RESUME_URL} />
        </>
    );
}
