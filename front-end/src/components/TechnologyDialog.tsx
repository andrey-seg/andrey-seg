import { MouseEvent, useEffect, useRef } from "react";
import { ITechnologyDto } from "../types/ITechnologyDto";
import { BadgeStage } from "./BadgeStage";

interface TechnologyDialogProps {
    technology: ITechnologyDto;
    onClose: () => void;
}

export function TechnologyDialog({ technology, onClose }: TechnologyDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) {
            dialog.showModal();
        }
    }, []);

    // Closing through the element itself is what makes the browser give focus back to the badge.
    function close(): void {
        dialogRef.current?.close();
    }

    function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>): void {
        if (event.target === event.currentTarget) {
            close();
        }
    }

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="technology-dialog-title"
            onClose={onClose}
            onClick={closeOnBackdrop}
            className="m-auto w-[min(760px,92%)] rounded-[14px] border border-line bg-surface text-ink backdrop:bg-bg/92"
        >
            <div className="flex flex-col items-center gap-5 p-5 text-center lg:gap-7 lg:p-9">
                <BadgeStage technologyId={technology.id} />
                <div className="flex max-w-[560px] flex-col items-center gap-3">
                    <h3 id="technology-dialog-title" className="font-display text-[32px] leading-[1.1] font-bold lg:text-[42px]">
                        {technology.name}
                    </h3>
                    <p className="text-sm text-card-text lg:text-base lg:leading-[1.7]">{technology.description}</p>
                    <p className="font-mono text-xs text-muted pointer-coarse:hidden">Passe o mouse sobre o selo para girá-lo.</p>
                    <p className="hidden font-mono text-xs text-muted pointer-coarse:block">Toque no selo para girá-lo.</p>
                    <button
                        type="button"
                        onClick={close}
                        className="min-h-12 cursor-pointer rounded-xs border border-line bg-surface px-5.5 font-mono text-[13px] transition-colors hover:border-accent hover:text-accent"
                    >
                        Fechar
                    </button>
                </div>
            </div>
        </dialog>
    );
}
