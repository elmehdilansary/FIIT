import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaUsers, FaMapMarkerAlt, FaCertificate, FaArrowRight, FaLinkedinIn } from 'react-icons/fa';
import { HiLightningBolt, HiAcademicCap, HiGlobe, HiShieldCheck, HiHeart, HiSparkles } from 'react-icons/hi';
import FloatingShapes from '../components/FloatingShapes';
import CountUp from '../components/CountUp';
import useScrollReveal from '../hooks/useScrollReveal';
import Interactive3DModel from '../components/Interactive3DModel';

const About = () => {
    const { t } = useTranslation();
    const ref = useScrollReveal();

    const stats = [
        { value: '5,000+', label: t('stats.students'), grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)' },
        { value: '15+', label: t('stats.courses'), grad: 'linear-gradient(135deg, #0d9488, #14b8a6)' },
        { value: '7', label: t('stats.centers'), grad: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
        { value: '3,000+', label: t('stats.certificates'), grad: 'linear-gradient(135deg, #8b5cf6, #6366f1)' },
    ];

    const values = [
        { icon: HiAcademicCap, title: t('about.excellenceTitle'), desc: t('about.excellenceDesc'), grad: 'linear-gradient(135deg, #0d9488, #14b8a6)' },
        { icon: HiGlobe, title: t('about.accessTitle'), desc: t('about.accessDesc'), grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)' },
        { icon: HiHeart, title: t('about.communityTitle'), desc: t('about.communityDesc'), grad: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
        { icon: HiSparkles, title: t('about.innovationTitle'), desc: t('about.innovationDesc'), grad: 'linear-gradient(135deg, #8b5cf6, #6366f1)' },
    ];

    const team = [
        { name: 'lansary el mehdi', role: t('about.roleCEO'), avatar: 'LM', color: 'linear-gradient(135deg, #0d9488, #14b8a6)' },
        { name: 'tayeb abail', role: t('about.roleCTO'), avatar: 'TA', color: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
        { name: 'mohamed imghri', role: t('about.roleHR'), avatar: 'MI', color: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
        { name: 'ayoub ait oumghar', role: t('about.roleMarketing'), avatar: 'AA', color: 'linear-gradient(135deg, #06b6d4, #3b82f6)' },
    ];

    return (
        <main ref={ref} style={{ paddingBottom: 64, position: 'relative', overflow: 'hidden' }}>
            <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.3 }} />
            <FloatingShapes variant="page" />

            <div className="container-main" style={{ position: 'relative', zIndex: 1 }}>
                {/* Hero */}
                <div className="animate-fade-in" style={{ textAlign: 'center', paddingTop: 48, marginBottom: 48 }}>
                    <div className="section-badge" style={{ margin: '0 auto 18px' }}>🏢 {t('about.badge')}</div>
                    <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 900, lineHeight: 1.15 }}>
                        {t('about.title')} <span className="text-gradient-animated">{t('about.titleHighlight')}</span>
                    </h1>
                    <p style={{
                        fontSize: 16, color: 'var(--color-text-muted)', marginTop: 16,
                        maxWidth: 560, margin: '16px auto 0', lineHeight: 1.7,
                    }}>
                        {t('about.subtitle')}
                    </p>
                </div>

                {/* Mission / Story Card */}
                <Interactive3DModel rotationScale={0.5} depth={15}>
                    <div className="card-glass reveal animate-glow" style={{ padding: 'clamp(32px, 5vw, 64px)', marginBottom: 40, position: 'relative', overflow: 'hidden', borderRadius: 32 }}>
                        <div className="gradient-mesh" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.4 }} />
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div className="section-badge" style={{ marginBottom: 24 }}>🎯 {t('about.missionBadge')}</div>
                            <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, marginBottom: 20 }}>
                                {t('about.missionTitle')}
                            </h2>
                            <p style={{ fontSize: 16, color: 'var(--color-text-muted)', lineHeight: 1.8, maxWidth: 800 }}>
                                {t('about.missionDesc')}
                            </p>
                        </div>
                    </div>
                </Interactive3DModel>

                {/* Stats */}
                <div className="reveal-pop" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18, marginBottom: 48 }}>
                    {stats.map(({ value, label }, i) => (
                        <Interactive3DModel key={i} rotationScale={1.5} depth={10}>
                            <div className="card-glass" style={{ padding: '28px 20px', textAlign: 'center', height: '100%', borderRadius: 20 }}>
                                <p className="text-gradient" style={{ fontSize: 32, fontWeight: 900, lineHeight: 1.1 }}>
                                    <CountUp end={value} delay={i * 0.1} />
                                </p>
                                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 8, fontWeight: 600 }}>{label}</p>
                            </div>
                        </Interactive3DModel>
                    ))}
                </div>

                {/* Values */}
                <div className="reveal" style={{ textAlign: 'center', marginBottom: 32 }}>
                    <div className="section-badge" style={{ margin: '0 auto' }}>💡 {t('about.valuesBadge')}</div>
                    <h2 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)', fontWeight: 900, marginTop: 18 }}>
                        {t('about.valuesTitle')}
                    </h2>
                </div>

                <div className="features-grid reveal-pop" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 48 }}>
                    {values.map(({ icon: Icon, title, desc, grad }, i) => (
                        <Interactive3DModel key={i} rotationScale={2} depth={15}>
                            <div className="card-glass" style={{ padding: 32, display: 'flex', flexDirection: 'column', height: '100%', borderRadius: 24 }}>
                                <div className="icon-3d shadow-accent" style={{
                                    width: 48, height: 48, borderRadius: 14, background: grad,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
                                }}>
                                    <Icon style={{ color: 'white', fontSize: 20 }} />
                                </div>
                                <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>{title}</h3>
                                <p style={{ fontSize: 13, color: 'var(--color-text-dim)', lineHeight: 1.8 }}>{desc}</p>
                            </div>
                        </Interactive3DModel>
                    ))}
                </div>

                {/* Team */}
                <div className="reveal" style={{ textAlign: 'center', marginBottom: 32 }}>
                    <div className="section-badge" style={{ margin: '0 auto' }}>👥 {t('about.teamBadge')}</div>
                    <h2 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)', fontWeight: 900, marginTop: 18 }}>
                        {t('about.teamTitle')}
                    </h2>
                </div>

                <div className="reveal-pop" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 48 }}>
                    {team.map(({ name, role, avatar, color }, i) => (
                        <Interactive3DModel key={i} rotationScale={3} depth={10}>
                            <div className="card-glass" style={{ padding: '32px 24px', textAlign: 'center', height: '100%', borderRadius: 24 }}>
                                <div className="icon-3d" style={{
                                    width: 72, height: 72, borderRadius: '50%', background: color,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 20px', fontSize: 24, color: 'white', fontWeight: 900,
                                    border: '4px solid rgba(255,255,255,0.1)'
                                }}>
                                    {avatar}
                                </div>
                                <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 6 }}>{name}</h3>
                                <p style={{ fontSize: 12, color: 'var(--color-text-dim)', fontWeight: 600 }}>{role}</p>
                                <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 16 }}>
                                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                        <FaLinkedinIn style={{ fontSize: 12, color: 'var(--color-primary-light)' }} />
                                    </div>
                                </div>
                            </div>
                        </Interactive3DModel>
                    ))}
                </div>

                {/* CTA */}
                <div className="card reveal-scale animate-glow" style={{
                    padding: 'clamp(36px, 5vw, 56px)', textAlign: 'center', position: 'relative', overflow: 'hidden',
                    borderColor: 'rgba(45,212,191,0.1)',
                }}>
                    <div className="gradient-mesh" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.6 }} />
                    <FloatingShapes variant="page" />
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <h2 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)', fontWeight: 900, marginBottom: 12 }}>
                            {t('about.ctaTitle')} <span className="text-gradient">{t('about.ctaHighlight')}</span>
                        </h2>
                        <p style={{ fontSize: 15, color: 'var(--color-text-muted)', maxWidth: 420, margin: '0 auto 28px', lineHeight: 1.7 }}>
                            {t('about.ctaDesc')}
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14 }}>
                            <Link to="/courses" className="btn-primary" style={{ padding: '14px 28px', fontSize: 15 }}>
                                {t('hero.cta')} <FaArrowRight style={{ fontSize: 11 }} />
                            </Link>
                            <Link to="/contact" className="btn-secondary" style={{ padding: '14px 28px', fontSize: 15 }}>
                                {t('contact.title')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .container-main > div:nth-child(4),
                    .container-main > div:nth-child(7),
                    .container-main > div:nth-child(9) {
                        grid-template-columns: 1fr 1fr !important;
                    }
                }
                @media (max-width: 480px) {
                    .container-main > div:nth-child(4),
                    .container-main > div:nth-child(7),
                    .container-main > div:nth-child(9) {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </main>
    );
};

export default About;
