import { motion, useScroll, useTransform } from 'framer-motion';

const GlobalScrollFX = () => {
    const { scrollYProgress } = useScroll();

    const yMain = useTransform(scrollYProgress, [0, 1], [0, -220]);
    const ySecondary = useTransform(scrollYProgress, [0, 1], [0, 180]);
    const xDrift = useTransform(scrollYProgress, [0, 1], [0, 120]);
    const spin = useTransform(scrollYProgress, [0, 1], [0, 140]);
    const spinReverse = useTransform(scrollYProgress, [0, 1], [0, -160]);

    return (
        <div className="global-scroll-fx" aria-hidden>
            <motion.div className="global-fx-orb global-fx-orb-a" style={{ y: yMain, rotate: spin }} />
            <motion.div className="global-fx-orb global-fx-orb-b" style={{ y: ySecondary, x: xDrift, rotate: spinReverse }} />
            <motion.div className="global-fx-orb global-fx-orb-c" style={{ y: yMain, x: xDrift, rotate: spin }} />

            <motion.div className="global-fx-ring global-fx-ring-a" style={{ rotate: spin }} />
            <motion.div className="global-fx-ring global-fx-ring-b" style={{ rotate: spinReverse }} />
        </div>
    );
};

export default GlobalScrollFX;

