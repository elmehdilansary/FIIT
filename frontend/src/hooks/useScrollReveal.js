import { useEffect, useRef } from 'react';

/**
 * Intersection Observer hook that adds 'visible' class to elements.
 * Accepts a dependency array (like 'courses') to re-observe when they update.
 */
const useScrollReveal = (deps = []) => {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Find all elements with reveal classes
        const elements = container.querySelectorAll('.reveal, .reveal-left, .reveal-scale, .reveal-3d, .reveal-pop');
        if (!elements.length) return;

        // Simple fallback to guarantee visibility without relying on scroll position
        const timeoutIds = [];
        elements.forEach((el, i) => {
            const delay = el.dataset.delay || (i * 0.1);
            const id = setTimeout(() => {
                el.classList.add('visible');
            }, (delay * 1000) + 100);
            timeoutIds.push(id);
        });

        return () => {
            timeoutIds.forEach(id => clearTimeout(id));
        };
    }, deps); // eslint-disable-line react-hooks/exhaustive-deps -- dynamic deps are intentional

    return containerRef;
};

export default useScrollReveal;
