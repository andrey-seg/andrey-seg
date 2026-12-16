import { Section } from "./Section";

interface AboutSectionProps {
    about: string;
}

export function AboutSection({ about }: AboutSectionProps) {
    return (
        <Section id="sobre" title="Sobre mim">
            <p className="max-w-[620px] leading-[1.8] text-card-text lg:text-lg lg:leading-[1.8]">{about}</p>
        </Section>
    );
}
