import { formatUrl } from "../utils/formatUrl";

interface ProjectLinkProps {
    label: string;
    url: string;
}

export function ProjectLink({ label, url }: ProjectLinkProps) {
    return (
        <p className="text-sm text-card-text">
            {label}:{" "}
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="wrap-anywhere text-accent2 underline hover:text-accent"
            >
                {formatUrl(url)}
            </a>
        </p>
    );
}
