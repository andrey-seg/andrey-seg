import { IAwardDto } from "../types/IAwardDto";
import { ICertificationDto } from "../types/ICertificationDto";
import { IEducationDto } from "../types/IEducationDto";
import { ILanguageDto } from "../types/ILanguageDto";
import { formatPeriod } from "../utils/formatPeriod";
import { SidebarGroup } from "./SidebarGroup";

interface ProfileSidebarProps {
    education: IEducationDto[];
    certifications: ICertificationDto[];
    awards: IAwardDto[];
    languages: ILanguageDto[];
}

function describeEducation(item: IEducationDto): string {
    const period = formatPeriod(item.startMonth, item.endMonth);
    const progress = item.inProgress ? " (em andamento)" : "";
    return `${item.institution} · ${period}${progress}`;
}

export function ProfileSidebar({ education, certifications, awards, languages }: ProfileSidebarProps) {
    return (
        <aside className="flex flex-col gap-12 border-t border-line bg-surface px-6 py-11 lg:w-[420px] lg:shrink-0 lg:px-12 lg:py-18">
            <SidebarGroup
                title="Formação"
                layout="stacked"
                items={education.map((item) => ({ id: item.id, title: item.course, detail: describeEducation(item) }))}
            />
            <SidebarGroup
                title="Certificações"
                layout="stacked"
                items={certifications.map((item) => ({ id: item.id, title: item.title, detail: item.issuer }))}
            />
            <SidebarGroup
                title="Prêmios"
                layout="stacked"
                items={awards.map((item) => ({ id: item.id, title: item.title, detail: item.issuer }))}
            />
            <SidebarGroup
                title="Idiomas"
                layout="inline"
                items={languages.map((item) => ({ id: item.id, title: item.name, detail: item.level }))}
            />
        </aside>
    );
}
