import { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { FaStar, FaPlay, FaCertificate, FaUsers } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Hero3DScene = ({ isPlaying, setIsPlaying }) => {
    const { t } = useTranslation();
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const [hovered, setHovered] = useState(false);

    const rotateY = useTransform(mx, [-100, 100], [-10, 10]);
    const rotateX = useTransform(my, [-100, 100], [8, -8]);

    const onMouseMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        mx.set(x * 0.25);
        my.set(y * 0.2);
    };

    const reset = () => {
        mx.set(0);
        my.set(0);
        setHovered(false);
    };

    return (
        <div
            style={{ perspective: 1500, width: '100%', display: 'flex', justifyContent: 'center' }}
            onMouseMove={onMouseMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={reset}
        >
            <motion.div
                style={{
                    width: '100%',
                    maxWidth: 520,
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d'
                }}
                className="hero-scene-card card-glass animate-glow"
            >
                <motion.div
                    className="hero-scene-aura"
                    animate={{ scale: hovered ? 1.12 : 1, opacity: hovered ? 0.7 : 0.45 }}
                    transition={{ duration: 0.5 }}
                />

                <div style={{ position: 'relative', zIndex: 2, overflow: 'hidden', borderRadius: 24 }}>
                    <div style={{ position: 'relative', height: 260, background: '#020617' }}>
                        {isPlaying ? (
                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/1SZle1skb84?autoplay=1"
                                title="TaalimPro Promo"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        ) : (
                            <div
                                onClick={() => setIsPlaying(true)}
                                style={{
                                    position: 'absolute', inset: 0, cursor: 'pointer',
                                    background: 'url(https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            >
                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(13,148,136,0.35), rgba(2,6,23,0.72))' }} />
                                <motion.div
                                    style={{
                                        position: 'absolute', top: '50%', left: '50%',
                                        transform: 'translate(-50%, -50%)',
                                        width: 86, height: 86, borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.13)',
                                        border: '1px solid rgba(255,255,255,0.32)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}
                                    animate={{ scale: [1, 1.08, 1] }}
                                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                                >
                                    <FaPlay style={{ fontSize: 24, color: 'white', marginLeft: 5 }} />
                                </motion.div>
                            </div>
                        )}
                    </div>

                    <div style={{ padding: 28 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <div className="icon-3d gradient-primary" style={{ width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <FaCertificate style={{ color: 'white', fontSize: 17 }} />
                                </div>
                                <div>
                                    <p style={{ fontSize: 15, fontWeight: 800 }}>{t('home.featuredCourse')}</p>
                                    <p style={{ fontSize: 12, color: 'var(--color-primary-light)', fontWeight: 700 }}>{t('home.webDev')}</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#fbbf24', fontWeight: 800, fontSize: 13 }}>
                                <FaStar /> 4.9
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                            <div className="hero-metric-box">
                                <FaUsers style={{ fontSize: 12 }} />
                                <span>+1.2k {t('stats.students').toLowerCase()}</span>
                            </div>
                            <div className="hero-metric-box">
                                <FaCertificate style={{ fontSize: 12 }} />
                                <span>{t('home.hero3d.isoReady')}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <motion.div
                    className="hero-floating-pill"
                    style={{ top: 14, left: 14 }}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                    {t('home.hero3d.ui3d')}
                </motion.div>
                <motion.div
                    className="hero-floating-pill"
                    style={{ top: 18, right: 18 }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                    {t('home.hero3d.liveLabs')}
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Hero3DScene;
