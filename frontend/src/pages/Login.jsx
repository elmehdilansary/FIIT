import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { FaGraduationCap, FaEnvelope, FaLock, FaArrowRight, FaEye, FaEyeSlash } from 'react-icons/fa';
import FloatingShapes from '../components/FloatingShapes';
import Interactive3DModel from '../components/Interactive3DModel';
import AuthShowcase3D from '../components/AuthShowcase3D';
import api from '../services/api';
import { parseApiError } from '../utils/parseApiError';

const Login = () => {
    const { t } = useTranslation();
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [apiStatus, setApiStatus] = useState('checking');

    useEffect(() => {
        let mounted = true;
        api.get('/health')
            .then(() => {
                if (mounted) setApiStatus('online');
            })
            .catch(() => {
                if (mounted) setApiStatus('offline');
            });
        return () => { mounted = false; };
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault(); setError(''); setLoading(true);
        try {
            await login(form.email, form.password);
            navigate('/dashboard');
        } catch (err) {
            setError(parseApiError(err, t('auth.loginFailed'), t('auth.serverOffline')));
        }
        setLoading(false);
    };

    return (
        <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', position: 'relative', overflow: 'hidden' }}>
            {/* Background */}
            <div className="gradient-mesh" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
            <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.4 }} />
            <FloatingShapes variant="auth" />

            <div className="container-main" style={{ width: '100%', position: 'relative', zIndex: 1 }}>
                <div className="auth-layout">
                    <div className="auth-form-shell">
                        <div className="animate-fade-in" style={{ textAlign: 'left', marginBottom: 24 }}>
                            <div className="icon-3d gradient-primary animate-float" style={{
                                width: 56, height: 56, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: 16, boxShadow: '0 8px 32px rgba(13,148,136,0.3)',
                            }}>
                                <FaGraduationCap style={{ color: 'white', fontSize: 22 }} />
                            </div>
                            <h1 style={{ fontSize: 30, fontWeight: 900, color: 'var(--color-text)' }}>{t('auth.login')}</h1>
                            <p style={{ fontSize: 14, color: 'var(--color-text-dim)', marginTop: 8 }}>{t('auth.welcome')}</p>
                            <div className="auth-status">
                                <span
                                    className="auth-status-dot"
                                    style={{ background: apiStatus === 'online' ? '#10b981' : apiStatus === 'offline' ? '#ef4444' : '#f59e0b' }}
                                />
                                {apiStatus === 'online'
                                    ? t('auth.serverOnline')
                                    : apiStatus === 'offline'
                                        ? t('auth.serverOffline')
                                        : t('common.loading')}
                            </div>
                        </div>

                        <Interactive3DModel rotationScale={5} depth={18} className="w-full">
                            <div className="card-glass animate-tilt-in delay-1 animate-glow" style={{ padding: '36px 32px', borderRadius: '20px' }}>
                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                    {error && (
                                        <div style={{
                                            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
                                            color: '#f87171', padding: '14px 18px', borderRadius: 12, fontSize: 14,
                                            display: 'flex', alignItems: 'center', gap: 10, fontWeight: 500
                                        }}>
                                            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444', flexShrink: 0 }} /> {error}
                                        </div>
                                    )}

                                    <div>
                                        <label style={{ display: 'block', fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{t('auth.email')}</label>
                                        <div style={{ position: 'relative' }}>
                                            <FaEnvelope style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-dim)', fontSize: 14 }} />
                                            <input
                                                type="email"
                                                value={form.email}
                                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                                style={{ paddingLeft: 46, height: 52, borderRadius: 12 }}
                                                placeholder="email@example.com"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{t('auth.password')}</label>
                                        <div style={{ position: 'relative' }}>
                                            <FaLock style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-dim)', fontSize: 14 }} />
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                value={form.password}
                                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                                style={{ paddingLeft: 46, paddingRight: 46, height: 52, borderRadius: 12 }}
                                                placeholder="••••••••"
                                                required
                                                minLength={6}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword((prev) => !prev)}
                                                style={{
                                                    position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                                                    border: 'none', background: 'transparent', color: 'var(--color-text-dim)',
                                                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                                                }}
                                            >
                                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                                            </button>
                                        </div>
                                    </div>

                                    <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', padding: '16px 0', marginTop: 8, fontSize: 16, fontWeight: 700, justifyContent: 'center' }}>
                                        {loading ? t('common.loading') : <>{t('auth.loginBtn')} <FaArrowRight style={{ fontSize: 12 }} /></>}
                                    </button>
                                </form>
                            </div>
                        </Interactive3DModel>

                        <p className="animate-fade-in delay-4" style={{ textAlign: 'center', marginTop: 22, fontSize: 13, color: 'var(--color-text-dim)' }}>
                            {t('auth.noAccount')}{' '}
                            <Link to="/register" style={{ color: 'var(--color-primary-light)', fontWeight: 700 }}>
                                {t('auth.register')}
                            </Link>
                        </p>
                    </div>

                    <div className="auth-side-shell">
                        <AuthShowcase3D mode="login" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
