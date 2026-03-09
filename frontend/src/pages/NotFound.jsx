import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaHome, FaGraduationCap, FaArrowRight } from 'react-icons/fa';
import FloatingShapes from '../components/FloatingShapes';
import Interactive3DModel from '../components/Interactive3DModel';

const NotFound = () => {
    const { t } = useTranslation();

    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '40px 24px', position: 'relative', overflow: 'hidden',
        }}>
            <div className="gradient-mesh" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
            <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.4 }} />
            <FloatingShapes variant="auth" />

            <div style={{ maxWidth: 480, width: '100%', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <div className="animate-fade-in">
                    <div style={{
                        fontSize: 'clamp(80px, 15vw, 140px)', fontWeight: 900, lineHeight: 1,
                        marginBottom: 16, letterSpacing: '-0.06em',
                    }}>
                        <span className="text-gradient-animated">404</span>
                    </div>
                </div>

                <Interactive3DModel rotationScale={6} depth={30} className="w-full">
                    <div className="card-glass animate-tilt-in delay-1 animate-glow" style={{ padding: '48px 40px', borderRadius: 32 }}>
                        <div className="icon-3d gradient-accent animate-float shadow-accent" style={{
                            width: 60, height: 60, borderRadius: 16,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 24px',
                        }}>
                            <FaGraduationCap style={{ color: 'white', fontSize: 24 }} />
                        </div>

                        <h1 style={{ fontSize: 24, fontWeight: 900, marginBottom: 12 }}>
                            {t('notFound.title')}
                        </h1>
                        <p style={{ fontSize: 15, color: 'var(--color-text-muted)', marginBottom: 32, lineHeight: 1.8 }}>
                            {t('notFound.desc')}
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <Link to="/" className="btn-primary" style={{ width: '100%', padding: '16px 0', fontSize: 15, borderRadius: 14, justifyContent: 'center' }}>
                                <FaHome /> <span>{t('nav.home')}</span>
                            </Link>
                            <Link to="/courses" className="btn-secondary" style={{ width: '100%', padding: '16px 0', fontSize: 15, borderRadius: 14, justifyContent: 'center' }}>
                                <span>{t('hero.cta')}</span> <FaArrowRight style={{ fontSize: 12 }} />
                            </Link>
                        </div>
                    </div>
                </Interactive3DModel>
            </div>
        </div>
    );
};

export default NotFound;
