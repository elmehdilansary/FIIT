import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaArrowRight, FaMapMarkerAlt, FaStar, FaGraduationCap, FaUsers, FaSearch, FaCertificate } from 'react-icons/fa';
import { HiLightningBolt, HiAcademicCap, HiGlobe, HiShieldCheck } from 'react-icons/hi';
import CourseCard from '../components/CourseCard';
import FloatingShapes from '../components/FloatingShapes';
import CareerPathFinder from '../components/CareerPathFinder';
import TestimonialCarousel from '../components/TestimonialCarousel';
import Interactive3DModel from '../components/Interactive3DModel';
import SmartNotification from '../components/SmartNotification';
import CountUp from '../components/CountUp';
import api from '../services/api';
import useScrollReveal from '../hooks/useScrollReveal';
import Hero3DScene from '../components/Hero3DScene';

const Home = () => {
    const { t } = useTranslation();
    const [courses, setCourses] = useState([]);
    const ref = useScrollReveal([courses]);

    useEffect(() => {
        api.get('/courses?limit=6').then(({ data }) => setCourses(data.courses || [])).catch(() => { });
    }, []);

    const stats = [
        { icon: FaUsers, value: '5,000+', label: t('stats.students'), grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)' },
        { icon: FaGraduationCap, value: '50+', label: t('stats.courses'), grad: 'linear-gradient(135deg, #0d9488, #14b8a6)' },
        { icon: FaMapMarkerAlt, value: '7', label: t('stats.centers'), grad: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
        { icon: FaCertificate, value: '3,000+', label: t('stats.certificates'), grad: 'linear-gradient(135deg, #8b5cf6, #6366f1)' },
    ];

    const features = [
        { icon: HiLightningBolt, title: t('home.fastLearning'), desc: t('home.fastLearningDesc'), grad: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
        { icon: HiAcademicCap, title: t('home.pdfCerts'), desc: t('home.pdfCertsDesc'), grad: 'linear-gradient(135deg, #0d9488, #14b8a6)' },
        { icon: HiGlobe, title: t('home.multilingual'), desc: t('home.multilingualDesc'), grad: 'linear-gradient(135deg, #8b5cf6, #6366f1)' },
        { icon: HiShieldCheck, title: t('home.securePay'), desc: t('home.securePayDesc'), grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)' },
    ];

    const [isPlaying, setIsPlaying] = useState(false);
    const [isPathFinderOpen, setIsPathFinderOpen] = useState(false);

    return (
        <main ref={ref}>
            {/* ═══ HERO ═══ */}
            <section style={{ position: 'relative', paddingTop: 64, paddingBottom: 72, overflow: 'hidden', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
                <div className="gradient-mesh" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
                <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.5 }} />
                <FloatingShapes variant="hero" />

                <div className="container-main" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: 'clamp(40px, 8vw, 100px)',
                        alignItems: 'center'
                    }} className="hero-grid">
                        {/* Left content */}
                        <div>
                            <div className="section-badge animate-fade-in" style={{ marginBottom: 24 }}>
                                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#34d399', display: 'inline-block', boxShadow: '0 0 12px rgba(52,211,153,0.5)' }} />
                                {t('home.platformBadge')}
                            </div>

                            <h1 className="animate-fade-in delay-1" style={{
                                fontSize: 'clamp(3.5rem, 8vw, 6rem)', fontWeight: 900, lineHeight: 0.9,
                                letterSpacing: '-0.06em', marginBottom: 32, fontFamily: 'var(--font-sans)',
                            }}>
                                {t('hero.title')}<br />
                                <span className="text-gradient-animated" style={{ fontSize: '1.1em' }}>{t('hero.titleHighlight')}</span>
                            </h1>

                            <p className="animate-fade-in delay-2" style={{
                                fontSize: 'clamp(17px, 1.2vw, 21px)', lineHeight: 1.6, color: 'var(--color-text-muted)',
                                marginBottom: 48, maxWidth: 560, fontWeight: 400
                            }}>
                                {t('hero.subtitle')}
                            </p>

                            <div className="animate-fade-in delay-3" style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 40 }}>
                                <Link to="/courses" className="btn-primary" style={{ padding: '15px 32px', fontSize: 15 }}>
                                    {t('hero.cta')} <FaArrowRight style={{ fontSize: 12 }} />
                                </Link>
                                <Link to="/centers" className="btn-secondary" style={{ padding: '15px 32px', fontSize: 15 }}>
                                    <FaMapMarkerAlt style={{ fontSize: 14 }} /> {t('hero.ctaSecondary')}
                                </Link>
                                <button
                                    onClick={() => setIsPathFinderOpen(true)}
                                    className="btn-secondary"
                                    style={{
                                        padding: '15px 32px', fontSize: 15,
                                        border: '1.5px solid var(--color-primary-light)',
                                        color: 'var(--color-primary-light)',
                                        background: 'rgba(45,212,191,0.05)'
                                    }}
                                >
                                    <FaSearch style={{ fontSize: 13 }} /> {t('home.pathFinder.cta')}
                                </button>
                            </div>

                            {/* Social proof */}
                            <div className="animate-fade-in delay-4" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                <div style={{ display: 'flex' }}>
                                    {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'].map((c, i) => (
                                        <div key={i} style={{
                                            width: 34, height: 34, borderRadius: '50%', background: c,
                                            border: '3px solid var(--color-dark)', marginLeft: i ? -10 : 0,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: 11, color: 'white', fontWeight: 700,
                                            transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
                                        }}
                                            onMouseEnter={(e) => { e.target.style.transform = 'scale(1.2) translateY(-4px)'; e.target.style.zIndex = '10'; }}
                                            onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; e.target.style.zIndex = '0'; }}>
                                            {String.fromCharCode(65 + i)}
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <div style={{ display: 'flex', gap: 3, color: '#fbbf24', fontSize: 13 }}>
                                        {[1, 2, 3, 4, 5].map(i => <FaStar key={i} />)}
                                    </div>
                                    <p style={{ fontSize: 12, color: 'var(--color-text-dim)', marginTop: 3 }}>{t('home.satisfiedStudents')}</p>
                                </div>
                            </div>
                        </div>

                        {/* Right — 3D Hero Scene */}
                        <div className="animate-tilt-in delay-3 hero-card-container" style={{ display: 'flex', justifyContent: 'center' }}>
                            <Hero3DScene isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ TRUSTED BY ═══ */}
            <section style={{ padding: '40px 0', borderBottom: '1px solid var(--color-border)', background: 'rgba(2, 6, 23, 0.3)' }}>
                <div className="container-main">
                    <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--color-text-dim)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 32, fontWeight: 700 }}>
                        {t('home.trustedBy')}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 'clamp(30px, 8vw, 100px)', opacity: 0.5, filter: 'grayscale(1) brightness(1.5)' }}>
                        {['Google', 'Microsoft', 'Adobe', 'Meta', 'Amazon', 'Apple'].map(brand => (
                            <div key={brand} style={{ fontSize: 'clamp(18px, 1.5vw, 24px)', fontWeight: 800, color: 'white', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 12 }}>
                                <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--color-primary-light)', boxShadow: '0 0 15px var(--color-primary-light)' }} />
                                {brand}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ STATS ═══ */}
            <section style={{ paddingBottom: 64, position: 'relative' }}>
                <div className="container-main">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18 }}>
                        {stats.map(({ icon: Icon, value, label, grad }, i) => (
                            <div key={i} className="card reveal-pop card-3d" data-delay={i * 0.1} style={{ padding: '28px 20px', textAlign: 'center', cursor: 'default' }}>
                                <div className="icon-3d" style={{ width: 48, height: 48, borderRadius: 14, background: grad, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                                    <Icon style={{ color: 'white', fontSize: 20 }} />
                                </div>
                                <p className="text-gradient" style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.1 }}>
                                    <CountUp end={value} delay={i * 0.1} />
                                </p>
                                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 6, fontWeight: 500 }}>{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ FEATURES ═══ */}
            <section style={{ paddingBottom: 64, position: 'relative' }}>
                <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.3 }} />
                <div className="container-main" style={{ position: 'relative' }}>
                    <div className="reveal" style={{ textAlign: 'center', marginBottom: 40 }}>
                        <div className="section-badge" style={{ margin: '0 auto' }}>✨ {t('home.whyFiit')}</div>
                        <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, color: 'var(--color-text)', marginTop: 18 }}>
                            {t('home.whyFiitTitle')} <span className="text-gradient">{t('home.whyFiitHighlight')}</span>
                        </h2>
                        <p style={{ fontSize: 15, color: 'var(--color-text-muted)', marginTop: 12, maxWidth: 460, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.7 }}>
                            {t('home.whyFiitDesc')}
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }} className="features-grid">
                        {features.map(({ icon: Icon, title, desc, grad }, i) => (
                            <div key={i} className="card reveal-pop card-3d" data-delay={i * 0.12} style={{ padding: 28, display: 'flex', flexDirection: 'column', cursor: 'default' }}>
                                <div className="icon-3d" style={{
                                    width: 50, height: 50, borderRadius: 14, background: grad,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: 18, flexShrink: 0,
                                }}>
                                    <Icon style={{ color: 'white', fontSize: 20, pointerEvents: 'none' }} />
                                </div>
                                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-text)', marginBottom: 10 }}>{title}</h3>
                                <p style={{ fontSize: 13, color: 'var(--color-text-dim)', lineHeight: 1.7 }}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ COURSES ═══ */}
            <section style={{ paddingBottom: 64 }}>
                <div className="container-main">
                    <div className="reveal" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 32 }}>
                        <div>
                            <div className="section-badge">🎓 {t('home.trainingBadge')}</div>
                            <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, color: 'var(--color-text)', marginTop: 18 }}>{t('courses.title')}</h2>
                            <p style={{ fontSize: 15, color: 'var(--color-text-muted)', marginTop: 8 }}>{t('courses.subtitle')}</p>
                        </div>
                        <Link to="/courses" className="btn-secondary" style={{ fontSize: 13, padding: '11px 20px', flexShrink: 0 }}>
                            {t('common.viewAll')} <FaArrowRight style={{ fontSize: 10 }} />
                        </Link>
                    </div>

                    {courses.length > 0 ? (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 18 }}>
                            {courses.map((c, i) => (
                                <div key={c._id} className="reveal-pop" data-delay={i * 0.08}><CourseCard course={c} /></div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 18 }}>
                            {[1, 2, 3].map(i => (
                                <div key={i} className="card reveal" data-delay={i * 0.1} style={{ overflow: 'hidden' }}>
                                    <div className="animate-skeleton" style={{ height: 160, background: 'linear-gradient(135deg, var(--color-surface-light), var(--color-surface))' }} />
                                    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                                        <div className="animate-skeleton" style={{ height: 16, background: 'var(--color-surface-light)', borderRadius: 8, width: '70%' }} />
                                        <div className="animate-skeleton" style={{ height: 12, background: 'var(--color-surface-light)', borderRadius: 8, width: '100%' }} />
                                        <div className="animate-skeleton" style={{ height: 12, background: 'var(--color-surface-light)', borderRadius: 8, width: '45%' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* ═══ TESTIMONIALS ═══ */}
            <section style={{ paddingBottom: 100, position: 'relative' }}>
                <div className="container-main">
                    <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
                        <div className="section-badge" style={{ margin: '0 auto' }}>💬 {t('home.testimonials.title')}</div>
                        <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, color: 'var(--color-text)', marginTop: 18 }}>
                            {t('home.testimonials.title')} <span className="text-gradient">{t('home.testimonials.highlight')}</span>
                        </h2>
                        <p style={{ fontSize: 15, color: 'var(--color-text-muted)', marginTop: 12, maxWidth: 500, marginLeft: 'auto', marginRight: 'auto' }}>
                            {t('home.testimonials.subtitle')}
                        </p>
                    </div>

                    <div className="reveal-pop">
                        <TestimonialCarousel />
                    </div>
                </div>
            </section>

            {/* Path Finder Modal */}
            <CareerPathFinder isOpen={isPathFinderOpen} onClose={() => setIsPathFinderOpen(false)} />

            {/* Smart Notification */}
            <SmartNotification />

            {/* ═══ CTA ═══ */}
            <section style={{ paddingBottom: 80, position: 'relative' }}>
                <div className="container-main">
                    <Interactive3DModel rotationScale={5} depth={30} className="w-full">
                        <div className="card-glass reveal-scale animate-glow" style={{
                            padding: 'clamp(40px, 7vw, 72px)', textAlign: 'center',
                            position: 'relative', overflow: 'hidden',
                            borderColor: 'rgba(45,212,191,0.2)',
                            borderRadius: '24px'
                        }}>
                            <div className="gradient-mesh" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.6 }} />
                            <div className="bg-dots" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.3 }} />
                            <FloatingShapes variant="page" />

                            <div style={{ position: 'relative', zIndex: 1 }}>
                                <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2.5rem)', fontWeight: 900, marginBottom: 16 }}>
                                    {t('home.readyToStart')} <span className="text-gradient-animated">{t('home.readyToStartHighlight')}</span> ?
                                </h2>
                                <p style={{ fontSize: 17, color: 'var(--color-text-muted)', maxWidth: 500, margin: '0 auto 36px', lineHeight: 1.7 }}>
                                    {t('home.readyToStartDesc')}
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 20 }}>
                                    <Link to="/register" className="btn-primary" style={{ padding: '16px 36px', fontSize: 16 }}>{t('home.createAccount')}</Link>
                                    <Link to="/courses" className="btn-secondary" style={{ padding: '16px 36px', fontSize: 16 }}>{t('hero.cta')}</Link>
                                </div>
                            </div>
                        </div>
                    </Interactive3DModel>
                </div>
            </section>

            <style>{`
                @media (max-width: 768px) {
                    .hero-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
                    .hero-card-container { display: none !important; }
                }
            `}</style>
        </main>
    );
};

export default Home;
