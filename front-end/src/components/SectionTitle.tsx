import { ReactNode } from "react";

interface SectionTitleProps {
    children: ReactNode;
}

export function SectionTitle({ children }: SectionTitleProps) {
    return <h2 className="font-display text-[28px] leading-[1.15] font-bold lg:text-4xl">{children}</h2>;
}
