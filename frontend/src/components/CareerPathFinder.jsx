import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaChevronRight, FaChevronLeft, FaLightbulb, FaRocket, FaPalette, FaBriefcase, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const CareerPathFinder = ({ isOpen, onClose }) => {
    const { t } = useTranslation();
    const [step, setStep] = useState(1);
    const [answers, setAnswers] = useState({});

    const steps = [
        {
            id: 1,
            question: t('home.pathFinder.q1'),
            options: [
                { id: 'new_career', label: t('home.pathFinder.q1_o1'), icon: FaRocket },
                { id: 'improve', label: t('home.pathFinder.q1_o2'), icon: FaLightbulb },
                { id: 'curiosity', label: t('home.pathFinder.q1_o3'), icon: FaBriefcase },
            ]
        },
        {
            id: 2,
            question: t('home.pathFinder.q2'),
            options: [
                { id: 'tech', label: t('home.pathFinder.q2_o1'), icon: FaRocket },
                { id: 'design', label: t('home.pathFinder.q2_o2'), icon: FaPalette },
                { id: 'business', label: t('home.pathFinder.q2_o3'), icon: FaBriefcase },
            ]
        }
    ];

    const getRecommendation = () => {
        const { field } = answers;
        if (field === 'tech') return { title: 'Full Stack Developer', desc: 'Master both frontend and backend technologies.', path: '/courses?category=development' };
        if (field === 'design') return { title: 'UI/UX Designer', desc: 'Create beautiful and functional user experiences.', path: '/courses?category=design' };
        if (field === 'business') return { title: 'Digital Marketer', desc: 'Master the art of online growth and business.', path: '/courses?category=marketing' };
        return { title: 'Web Development', desc: 'The perfect starting point for any digital career.', path: '/courses' };
    };

    const handleSelect = (optionId) => {
        if (step === 1) {
            setAnswers({ goal: optionId });
            setStep(2);
        } else {
            setAnswers({ ...answers, field: optionId });
            setStep(3);
        }
    };

    if (!isOpen) return null;

    const currentStepData = steps[step - 1];
    const recommendation = step === 3 ? getRecommendation() : null;

    return (
        <AnimatePresence>
            <div style={{
                position: 'fixed', inset: 0, zIndex: 1000,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: 20
            }}>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    style={{ position: 'absolute', inset: 0, background: 'rgba(6,10,20,0.85)', backdropFilter: 'blur(10px)' }}
                />

                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="card"
                    style={{
                        width: '100%', maxWidth: 500, position: 'relative', zIndex: 1,
                        padding: '40px 30px', overflow: 'hidden',
                        borderColor: 'rgba(45,212,191,0.2)',
                    }}
                >
                    <button onClick={onClose} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: 'var(--color-text-dim)', cursor: 'pointer' }}>
                        <FaTimes />
                    </button>

                    {step < 3 ? (
                        <div>
                            <div style={{ display: 'flex', gap: 6, marginBottom: 24, justifyContent: 'center' }}>
                                {[1, 2].map(s => (
                                    <div key={s} style={{
                                        width: 40, height: 4, borderRadius: 2,
                                        background: s <= step ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)',
                                        transition: 'all 0.4s'
                                    }} />
                                ))}
                            </div>

                            <h3 style={{ fontSize: 22, fontWeight: 800, textAlign: 'center', marginBottom: 30 }}>{currentStepData.question}</h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                {currentStepData.options.map(opt => (
                                    <button
                                        key={opt.id}
                                        onClick={() => handleSelect(opt.id)}
                                        className="card-3d"
                                        style={{
                                            padding: '20px', display: 'flex', alignItems: 'center', gap: 16,
                                            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: 16, textAlign: 'left', cursor: 'pointer', transition: 'all 0.3s',
                                            color: 'var(--color-text)'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-primary)'}
                                        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                                    >
                                        <div style={{
                                            width: 44, height: 44, borderRadius: 12,
                                            background: 'linear-gradient(135deg, rgba(20,184,166,0.1), rgba(20,184,166,0.2))',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: 'var(--color-primary)', fontSize: 18
                                        }}>
                                            <opt.icon />
                                        </div>
                                        <span style={{ fontSize: 16, fontWeight: 600 }}>{opt.label}</span>
                                        <FaChevronRight style={{ marginLeft: 'auto', fontSize: 12, opacity: 0.5 }} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center' }}>
                            <div className="icon-3d" style={{
                                width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #0d9488, #14b8a6)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px',
                                fontSize: 32, color: 'white'
                            }}>
                                <FaRocket />
                            </div>
                            <p style={{ fontSize: 14, color: 'var(--color-text-dim)', textTransform: 'uppercase', letterSpacing: 1 }}>{t('home.pathFinder.result')}</p>
                            <h2 className="text-gradient" style={{ fontSize: 28, fontWeight: 900, margin: '12px 0' }}>{recommendation.title}</h2>
                            <p style={{ fontSize: 16, color: 'var(--color-text-muted)', marginBottom: 32 }}>{recommendation.desc}</p>

                            <a href={recommendation.path} className="btn-primary" style={{ display: 'block', width: '100%', padding: '16px', fontSize: 16 }}>
                                {t('hero.cta')}
                            </a>

                            <button
                                onClick={() => setStep(1)}
                                style={{ background: 'none', border: 'none', color: 'var(--color-text-dim)', marginTop: 20, fontSize: 13, cursor: 'pointer', textDecoration: 'underline' }}
                            >
                                {t('home.pathFinder.restart')}
                            </button>
                        </div>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default CareerPathFinder;
