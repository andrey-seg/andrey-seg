import { useEffect, useRef, useState } from "react";

export function useIsVisible<T extends Element>() {
    const ref = useRef<T>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(([entry]) => {
            setIsVisible(entry.isIntersecting);
        });
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return { ref, isVisible };
}
