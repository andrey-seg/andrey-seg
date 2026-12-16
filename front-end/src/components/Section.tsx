import { ReactNode } from "react";
import { SectionTitle } from "./SectionTitle";

interface SectionProps {
    id: string;
    title: string;
    children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
    return (
        <section id={id} className="flex flex-col gap-6 border-t border-line px-6 py-11 lg:gap-8 lg:px-24 lg:py-18">
            <SectionTitle>{title}</SectionTitle>
            {children}
        </section>
    );
}
