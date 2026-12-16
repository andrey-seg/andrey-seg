import { useEffect, useRef, useState } from "react";

export function useIsVisible<T extends Element>(margin = "0px") {
    const ref = useRef<T>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            { rootMargin: margin },
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, [margin]);

    return { ref, isVisible };
}
