import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { FaGraduationCap, FaEnvelope, FaLock, FaUser, FaArrowRight, FaEye, FaEyeSlash } from 'react-icons/fa';
import FloatingShapes from '../components/FloatingShapes';
import Interactive3DModel from '../components/Interactive3DModel';
import AuthShowcase3D from '../components/AuthShowcase3D';
import api from '../services/api';
import { parseApiError } from '../utils/parseApiError';

const Register = () => {
    const { t } = useTranslation();
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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
        e.preventDefault(); setError('');
        if (form.password !== form.confirmPassword) { setError(t('auth.passwordMismatch')); return; }
        setLoading(true);
        try { await register(form.name, form.email, form.password); navigate('/dashboard'); }
        catch (err) { setError(parseApiError(err, t('auth.registerFailed'), t('auth.serverOffline'))); }
        setLoading(false);
    };

    const fields = [
        { key: 'name', type: 'text', label: t('auth.name'), icon: FaUser, ph: 'lansary el mehdi', min: 2 },
        { key: 'email', type: 'email', label: t('auth.email'), icon: FaEnvelope, ph: 'email@example.com' },
        { key: 'password', type: showPassword ? 'text' : 'password', label: t('auth.password'), icon: FaLock, ph: '••••••••', min: 6 },
        { key: 'confirmPassword', type: showConfirmPassword ? 'text' : 'password', label: t('auth.confirmPassword'), icon: FaLock, ph: '••••••••', min: 6 },
    ];

    return (
        <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', position: 'relative', overflow: 'hidden' }}>
            <div className="gradient-mesh" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
            <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.4 }} />
            <FloatingShapes variant="auth" />

            <div className="container-main" style={{ width: '100%', position: 'relative', zIndex: 1 }}>
                <div className="auth-layout">
                    <div className="auth-form-shell">
                        <div className="animate-fade-in" style={{ textAlign: 'left', marginBottom: 24 }}>
                            <div className="icon-3d gradient-accent animate-float" style={{
                                width: 56, height: 56, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: 16, boxShadow: '0 8px 32px rgba(99,102,241,0.3)',
                            }}>
                                <FaGraduationCap style={{ color: 'white', fontSize: 22 }} />
                            </div>
                            <h1 style={{ fontSize: 30, fontWeight: 900 }}>{t('auth.register')}</h1>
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
                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                                    {error && (
                                        <div style={{
                                            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
                                            color: '#f87171', padding: '14px 18px', borderRadius: 12, fontSize: 14,
                                            display: 'flex', alignItems: 'center', gap: 10, fontWeight: 500
                                        }}>
                                            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444', flexShrink: 0 }} /> {error}
                                        </div>
                                    )}

                                    {fields.map(({ key, type, label, icon: Icon, ph, min }) => (
                                        <div key={key}>
                                            <label style={{ display: 'block', fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</label>
                                            <div style={{ position: 'relative' }}>
                                                <Icon style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-dim)', fontSize: 14 }} />
                                                <input
                                                    type={type}
                                                    value={form[key]}
                                                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                                                    style={{ paddingLeft: 46, paddingRight: key.includes('password') ? 46 : 16, height: 50, borderRadius: 12 }}
                                                    placeholder={ph}
                                                    required
                                                    minLength={min}
                                                />
                                                {key === 'password' && (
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
                                                )}
                                                {key === 'confirmPassword' && (
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                                                        style={{
                                                            position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                                                            border: 'none', background: 'transparent', color: 'var(--color-text-dim)',
                                                            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                                                        }}
                                                    >
                                                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}

                                    <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', padding: '16px 0', marginTop: 8, fontSize: 16, fontWeight: 700, justifyContent: 'center' }}>
                                        {loading ? t('common.loading') : <>{t('auth.registerBtn')} <FaArrowRight style={{ fontSize: 12 }} /></>}
                                    </button>
                                </form>
                            </div>
                        </Interactive3DModel>

                        <p className="animate-fade-in delay-4" style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: 'var(--color-text-dim)' }}>
                            {t('auth.hasAccount')}{' '}
                            <Link to="/login" style={{ color: 'var(--color-primary-light)', fontWeight: 700 }}>{t('auth.login')}</Link>
                        </p>
                    </div>

                    <div className="auth-side-shell">
                        <AuthShowcase3D mode="register" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
