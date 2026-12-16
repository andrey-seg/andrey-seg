import { LinkButton } from "./LinkButton";

interface HeroSectionProps {
    firstName: string;
    lastName: string;
    headline: string;
    location: string;
}

export function HeroSection({ firstName, lastName, headline, location }: HeroSectionProps) {
    return (
        <header className="relative overflow-hidden">
            <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 -mt-4 -mr-6 mask-b-from-20% mask-b-to-95% font-display text-[130px] leading-none tracking-[-.05em] text-transparent select-none [-webkit-text-stroke:1.5px_var(--color-accent)] motion-safe:animate-appear lg:-mt-7 lg:-mr-14 lg:text-[200px]"
            >
                DEV
            </span>
            <div className="relative flex flex-col justify-center gap-4.5 px-6 pt-28 pb-12 lg:min-h-[500px] lg:gap-6 lg:px-24 lg:py-20">
                <p className="font-mono text-[13px] text-accent">-- currículo 2026</p>
                <h1 className="font-display text-[62px] leading-none font-bold tracking-[-.02em] lg:text-[112px]">
                    <span className="block w-fit motion-safe:animate-type-first-name">{firstName}</span>{" "}
                    <span className="block w-fit text-accent motion-safe:animate-type-last-name">{lastName}</span>
                </h1>
                <div className="font-mono text-[13px] text-muted">
                    <p>{headline}</p>
                    <p>{location}</p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                    <LinkButton href="#contato" variant="primary">Entrar em contato</LinkButton>
                    <LinkButton href="#projetos" variant="secondary">Ver projetos</LinkButton>
                </div>
            </div>
        </header>
    );
}
