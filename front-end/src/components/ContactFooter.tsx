import { IContactDto } from "../types/IContactDto";
import { FooterBackground } from "./FooterBackground";
import { LinkButton } from "./LinkButton";
import { SectionTitle } from "./SectionTitle";

interface ContactFooterProps {
    contact: IContactDto;
    resumeUrl: string | null;
}

export function ContactFooter({ contact, resumeUrl }: ContactFooterProps) {
    return (
        <footer
            id="contato"
            className="relative isolate flex min-h-[340px] flex-col justify-center gap-6 overflow-hidden border-t border-line bg-surface px-6 py-11 lg:gap-8 lg:px-24 lg:py-18"
        >
            <FooterBackground />
            {/* The solid boxes keep the text readable over the moving background. */}
            <div className="w-fit rounded-xs bg-surface px-3 py-1.5">
                <SectionTitle>Vamos conversar?</SectionTitle>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <LinkButton href={`mailto:${contact.email}`} variant="primary">E-mail</LinkButton>
                <LinkButton href={contact.linkedinUrl} variant="secondary" external>LinkedIn</LinkButton>
                <LinkButton href={contact.githubUrl} variant="secondary" external>GitHub</LinkButton>
                {resumeUrl !== null && (
                    <LinkButton href={resumeUrl} variant="secondary" download>Baixar PDF</LinkButton>
                )}
            </div>
            <p className="w-fit rounded-xs bg-surface px-3 py-1.5 text-sm wrap-anywhere text-card-text">
                {contact.email} · {contact.phone} · {contact.location}
            </p>
        </footer>
    );
}
