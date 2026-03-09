import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaTimesCircle } from 'react-icons/fa';
import FloatingShapes from '../components/FloatingShapes';
import Interactive3DModel from '../components/Interactive3DModel';

const PaymentCancel = () => {
    const { t } = useTranslation();

    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '40px 24px', position: 'relative', overflow: 'hidden',
        }}>
            <div className="gradient-mesh" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
            <FloatingShapes variant="auth" />

            <div style={{ maxWidth: 440, width: '100%', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <Interactive3DModel rotationScale={4} depth={20} className="w-full">
                    <div className="card-glass animate-tilt-in animate-glow" style={{ padding: '56px 40px', borderRadius: 32 }}>
                        <div className="icon-3d gradient-error animate-float shadow-accent" style={{
                            width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, #f43f5e, #e11d48)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px',
                            boxShadow: '0 8px 32px rgba(244,63,94,0.3)',
                        }}>
                            <FaTimesCircle style={{ color: 'white', fontSize: 28 }} />
                        </div>
                        <h1 style={{ fontSize: 24, fontWeight: 900, color: 'white', marginBottom: 12 }}>
                            {t('payment.cancel')}
                        </h1>
                        <p style={{ fontSize: 15, color: 'var(--color-text-muted)', marginBottom: 32, lineHeight: 1.8 }}>
                            {t('payment.cancelMsg')}
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <Link to="/courses" className="btn-primary" style={{ width: '100%', padding: '16px 0', fontSize: 16, borderRadius: 14, justifyContent: 'center' }}>
                                {t('payment.retry')}
                            </Link>
                            <Link to="/" className="btn-secondary" style={{ width: '100%', padding: '16px 0', fontSize: 16, borderRadius: 14, justifyContent: 'center' }}>
                                {t('nav.home')}
                            </Link>
                        </div>
                    </div>
                </Interactive3DModel>
            </div>
        </div>
    );
};

export default PaymentCancel;
