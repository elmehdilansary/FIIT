import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Reusable floating 3D shapes as background decoration.
 * Pass variant="hero" | "auth" | "page" for different arrangements.
 */
const FloatingShapes = ({ variant = 'page' }) => {
    const { scrollYProgress } = useScroll();

    const configs = {
        hero: [
            { w: 120, h: 120, top: '8%', right: '5%', color: 'teal', rot: 15, anim: 'float-slow', dur: '7s', radius: '24px', depthY: -140, depthX: -30, spin: 60 },
            { w: 80, h: 80, top: '60%', right: '12%', color: 'purple', rot: -20, anim: 'float-reverse', dur: '6s', radius: '18px', depthY: 120, depthX: 25, spin: -70 },
            { w: 50, h: 50, top: '25%', right: '25%', color: 'amber', rot: 45, anim: 'float-slow', dur: '8s', radius: '14px', depthY: -80, depthX: 16, spin: 90 },
            { w: 160, h: 160, bottom: '5%', right: '-3%', color: 'teal', rot: 30, anim: 'float-reverse', dur: '9s', radius: '50%', ring: true, depthY: 150, depthX: -34, spin: -80 },
            { w: 100, h: 100, top: '40%', right: '35%', color: 'purple', rot: 0, anim: 'float-slow', dur: '10s', radius: '50%', ring: true, depthY: -120, depthX: 25, spin: 60 },
            { w: 6, h: 6, top: '20%', right: '18%', color: 'teal', anim: 'float-slow', dur: '4s', radius: '50%', dot: true, depthY: -65, depthX: -20, spin: 120 },
            { w: 4, h: 4, top: '70%', right: '22%', color: 'amber', anim: 'float-reverse', dur: '5s', radius: '50%', dot: true, depthY: 75, depthX: 16, spin: -120 },
            { w: 5, h: 5, top: '45%', right: '8%', color: 'purple', anim: 'float-slow', dur: '6s', radius: '50%', dot: true, depthY: -70, depthX: 18, spin: 110 },
        ],
        auth: [
            { w: 100, h: 100, top: '10%', left: '5%', color: 'teal', rot: 20, anim: 'float-slow', dur: '8s', radius: '20px', depthY: -130, depthX: -35, spin: 80 },
            { w: 60, h: 60, bottom: '15%', right: '8%', color: 'purple', rot: -15, anim: 'float-reverse', dur: '7s', radius: '16px', depthY: 90, depthX: 18, spin: -70 },
            { w: 140, h: 140, top: '50%', left: '-5%', color: 'purple', rot: 0, anim: 'float-slow', dur: '10s', radius: '50%', ring: true, depthY: -110, depthX: 30, spin: 65 },
            { w: 80, h: 80, bottom: '20%', right: '20%', color: 'amber', rot: 0, anim: 'float-reverse', dur: '9s', radius: '50%', ring: true, depthY: 95, depthX: -20, spin: -80 },
            { w: 5, h: 5, top: '30%', right: '15%', color: 'teal', anim: 'float-slow', dur: '4s', radius: '50%', dot: true, depthY: -75, depthX: 20, spin: 130 },
            { w: 4, h: 4, bottom: '40%', left: '12%', color: 'amber', anim: 'float-reverse', dur: '5s', radius: '50%', dot: true, depthY: 60, depthX: -15, spin: -130 },
        ],
        page: [
            { w: 80, h: 80, top: '5%', right: '3%', color: 'teal', rot: 10, anim: 'float-slow', dur: '8s', radius: '18px', depthY: -90, depthX: 24, spin: 70 },
            { w: 60, h: 60, top: '50%', left: '2%', color: 'purple', rot: -25, anim: 'float-reverse', dur: '7s', radius: '14px', depthY: 85, depthX: -20, spin: -80 },
            { w: 100, h: 100, bottom: '10%', right: '8%', color: 'amber', rot: 0, anim: 'float-slow', dur: '9s', radius: '50%', ring: true, depthY: 110, depthX: 28, spin: 75 },
        ],
    };

    const shapes = configs[variant] || configs.page;

    const gradients = {
        teal: 'linear-gradient(135deg, #0d9488, #2dd4bf)',
        purple: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        amber: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    };

    const borderColors = {
        teal: 'rgba(45,212,191,0.2)',
        purple: 'rgba(129,140,248,0.2)',
        amber: 'rgba(251,191,36,0.2)',
    };

    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0, perspective: 1400 }}>
            {shapes.map((s, i) => (
                <ScrollShape
                    key={`${variant}-${i}`}
                    shape={s}
                    index={i}
                    scrollYProgress={scrollYProgress}
                    gradients={gradients}
                    borderColors={borderColors}
                />
            ))}
        </div>
    );
};

export default FloatingShapes;

const ScrollShape = ({ shape, index, scrollYProgress, gradients, borderColors }) => {
    const y = useTransform(scrollYProgress, [0, 1], [0, shape.depthY || 80]);
    const x = useTransform(scrollYProgress, [0, 1], [0, shape.depthX || 16]);
    const rotate = useTransform(
        scrollYProgress,
        [0, 1],
        [shape.rot || 0, (shape.rot || 0) + (shape.spin || 60)]
    );
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.94]);

    return (
        <motion.div
            style={{
                position: 'absolute',
                width: shape.w,
                height: shape.h,
                top: shape.top,
                bottom: shape.bottom,
                left: shape.left,
                right: shape.right,
                borderRadius: shape.radius || '16px',
                background: shape.ring || shape.dot ? 'transparent' : gradients[shape.color],
                border: shape.ring ? `2px solid ${borderColors[shape.color]}` : 'none',
                opacity: shape.dot ? 0.5 : shape.ring ? 0.12 : 0.08,
                animation: `${shape.anim} ${shape.dur} ease-in-out infinite`,
                animationDelay: `${index * 0.35}s`,
                x,
                y,
                rotate,
                scale,
                ...(shape.dot && {
                    background: gradients[shape.color],
                    opacity: 0.42,
                    boxShadow: `0 0 12px ${borderColors[shape.color]}`,
                }),
            }}
        />
    );
};
