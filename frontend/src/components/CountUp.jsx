import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

const CountUp = ({ end, duration = 2, delay = 0 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (!isInView) return;

        let startTime = null;
        const startValue = 0;
        const endValue = parseInt(end.replace(/,/g, '').replace(/\+/g, ''));

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

            // Ease out quad
            const easedProgress = 1 - (1 - progress) * (1 - progress);

            const currentCount = Math.floor(easedProgress * (endValue - startValue) + startValue);
            setCount(currentCount);

            if (progress < 1) {
                window.requestAnimationFrame(animate);
            }
        };

        const timeoutId = setTimeout(() => {
            window.requestAnimationFrame(animate);
        }, delay * 1000);

        return () => clearTimeout(timeoutId);
    }, [isInView, end, duration, delay]);

    const formatNumber = (num) => {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    const hasPlus = end.includes('+');

    return (
        <span ref={ref}>
            {end.includes('$') && '$'}
            {formatNumber(count)}
            {hasPlus && '+'}
        </span>
    );
};

export default CountUp;
