import { motion } from 'framer-motion';
import { FaGraduationCap, FaChartLine, FaCertificate, FaRocket } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const floatingVariants = {
    animate: {
        y: [0, -12, 0],
        rotate: [0, 2, 0],
        transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
    }
};

const AuthShowcase3D = ({ mode = 'login' }) => {
    const { t } = useTranslation();

    const stats = [
        { icon: FaGraduationCap, value: '50+', label: t('stats.courses') },
        { icon: FaCertificate, value: '3K+', label: t('stats.certificates') },
        { icon: FaChartLine, value: '95%', label: t('auth.showcase.successRate') }
    ];

    return (
        <div className="auth-showcase-shell">
            <motion.div
                className="auth-showcase-glow"
                animate={{
                    scale: [1, 1.08, 1],
                    opacity: [0.22, 0.32, 0.22]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />

            <motion.div
                className="auth-showcase-card card-glass"
                initial={{ opacity: 0, x: 30, rotateY: -10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="auth-showcase-badge">
                    <FaRocket style={{ fontSize: 12 }} />
                    {mode === 'register' ? t('auth.register') : t('auth.login')}
                </div>

                <h3 className="auth-showcase-title">
                    {mode === 'register'
                        ? t('auth.showcase.registerTitle')
                        : t('auth.showcase.loginTitle')}
                </h3>
                <p className="auth-showcase-subtitle">{t('hero.subtitle')}</p>

                <div className="auth-showcase-grid">
                    {stats.map((item, idx) => (
                        <motion.div
                            key={item.label}
                            className="auth-showcase-stat"
                            variants={floatingVariants}
                            animate="animate"
                            transition={{ delay: idx * 0.2 }}
                        >
                            <div className="auth-showcase-icon">
                                <item.icon style={{ fontSize: 14 }} />
                            </div>
                            <p className="auth-showcase-value">{item.value}</p>
                            <p className="auth-showcase-label">{item.label}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="auth-showcase-orbit">
                    {[0, 1, 2].map((i) => (
                        <motion.span
                            key={i}
                            className="auth-orb"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10 + i * 4, repeat: Infinity, ease: 'linear' }}
                            style={{ transformOrigin: `${70 + i * 20}px 40px` }}
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default AuthShowcase3D;
