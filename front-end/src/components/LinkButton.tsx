import { ReactNode } from "react";

type LinkButtonVariant = "primary" | "secondary";

interface LinkButtonProps {
    href: string;
    variant: LinkButtonVariant;
    external?: boolean;
    download?: boolean;
    children: ReactNode;
}

const VARIANT_CLASSES: Record<LinkButtonVariant, string> = {
    primary: "border-accent bg-accent font-bold text-bg hover:border-accent2 hover:bg-accent2",
    secondary: "border-line bg-surface text-ink hover:border-accent hover:text-accent",
};

export function LinkButton({ href, variant, external = false, download = false, children }: LinkButtonProps) {
    return (
        <a
            href={href}
            download={download}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={`flex min-h-12 items-center justify-center rounded-xs border px-5.5 font-mono text-[13px] transition-colors ${VARIANT_CLASSES[variant]}`}
        >
            {children}
        </a>
    );
}
