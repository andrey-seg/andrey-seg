import { useFollowPointer } from "../hooks/useFollowPointer";

export function UserPointer() {
    const ref = useFollowPointer<HTMLDivElement>();

    return (
        <div
            ref={ref}
            popover="manual"
            aria-hidden="true"
            className="group pointer-events-none fixed inset-auto top-0 left-0 m-0 overflow-visible border-0 bg-transparent p-0 opacity-0 data-visible:opacity-100"
        >
            <svg
                viewBox="0 0 24 24"
                className="-mt-[3px] -ml-1 block size-6 fill-accent stroke-white stroke-[1.6] drop-shadow-[0_2px_3px_rgb(0_0_0/.5)] [stroke-linejoin:round] group-data-pressed:scale-85"
            >
                <path d="M4 3l16 8-7 2-3 7z" />
            </svg>
            <span className="absolute top-4.5 left-3.5 rounded-full bg-accent px-2.5 py-[3px] font-mono text-xs leading-[1.4] font-bold whitespace-nowrap text-bg">
                você
            </span>
        </div>
    );
}
