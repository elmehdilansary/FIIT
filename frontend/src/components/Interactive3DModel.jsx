import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion';

const Interactive3DModel = ({
    children,
    className = "",
    depth = 50,
    glowColor = "rgba(45, 212, 191, 0.2)",
    rotationScale = 15
}) => {
    const containerRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    const pointerRotateX = useTransform(y, [-100, 100], [rotationScale, -rotationScale]);
    const pointerRotateY = useTransform(x, [-100, 100], [-rotationScale, rotationScale]);
    const scrollTiltX = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2]);
    const scrollTiltY = useTransform(scrollYProgress, [0, 0.5, 1], [2, 0, -2]);
    const scrollLift = useTransform(scrollYProgress, [0, 0.5, 1], [22, 0, -22]);
    const rotateX = useTransform([pointerRotateX, scrollTiltX], ([a, b]) => a + b);
    const rotateY = useTransform([pointerRotateY, scrollTiltY], ([a, b]) => a + b);

    function handleMouse(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left - rect.width / 2);
        y.set(event.clientY - rect.top - rect.height / 2);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            ref={containerRef}
            style={{
                rotateX,
                rotateY,
                y: scrollLift,
                transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100, damping: 20 }}
            onMouseMove={handleMouse}
            onMouseLeave={handleMouseLeave}
            className={`relative rounded-2xl perspective-container ${className}`}
        >
            <div
                style={{ transform: `translateZ(${depth}px)` }}
                className="relative z-10 w-full h-full"
            >
                {children}
            </div>

            {/* Dynamic 3D Shadow/Glow that follows movement slightly behind */}
            <motion.div
                style={{
                    rotateX: useTransform(y, [-100, 100], [rotationScale / 2, -rotationScale / 2]),
                    rotateY: useTransform(x, [-100, 100], [-rotationScale / 2, rotationScale / 2]),
                    transform: `translateZ(${-depth / 2}px)`,
                    boxShadow: `0 30px 60px -12px ${glowColor}, 0 18px 36px -18px ${glowColor}`,
                }}
                className="absolute inset-0 rounded-2xl z-0 pointer-events-none transition-all duration-300 ease-out opacity-60 mix-blend-screen"
            />
        </motion.div>
    );
};

export default Interactive3DModel;
