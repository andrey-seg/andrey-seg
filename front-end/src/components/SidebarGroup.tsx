import { SectionTitle } from "./SectionTitle";

type SidebarGroupLayout = "stacked" | "inline";

interface SidebarGroupProps {
    title: string;
    layout: SidebarGroupLayout;
    items: { id: string; title: string; detail: string }[];
}

const LAYOUT_CLASSES: Record<SidebarGroupLayout, string> = {
    stacked: "flex-col gap-0.5",
    inline: "justify-between gap-3",
};

export function SidebarGroup({ title, layout, items }: SidebarGroupProps) {
    if (items.length === 0) {
        return null;
    }

    return (
        <div className="flex flex-col gap-5">
            <SectionTitle>{title}</SectionTitle>
            <ul>
                {items.map((item) => (
                    <li key={item.id} className={`flex border-t border-line py-3.5 text-sm ${LAYOUT_CLASSES[layout]}`}>
                        <span>{item.title}</span>
                        <span className="font-mono text-[11px] text-muted">{item.detail}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
