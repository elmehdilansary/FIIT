import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaClock } from 'react-icons/fa';
import { HiChatBubbleLeftRight, HiEnvelope, HiPhone } from 'react-icons/hi2';
import api from '../services/api';
import FloatingShapes from '../components/FloatingShapes';
import useScrollReveal from '../hooks/useScrollReveal';
import Interactive3DModel from '../components/Interactive3DModel';

const Contact = () => {
    const { t } = useTranslation();
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const ref = useScrollReveal();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); setLoading(true);
        try {
            await api.post('/contact', form);
            setSuccess(true);
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            setError(err.response?.data?.message || t('common.error'));
        }
        setLoading(false);
    };

    const contactCards = [
        {
            icon: HiEnvelope,
            title: t('contact.emailTitle'),
            desc: 'contact@taalimpro.ma',
            grad: 'linear-gradient(135deg, #0d9488, #14b8a6)',
        },
        {
            icon: HiPhone,
            title: t('contact.phoneTitle'),
            desc: '+212 522 123 456',
            grad: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        },
        {
            icon: FaClock,
            title: t('contact.hoursTitle'),
            desc: t('contact.hoursDesc'),
            grad: 'linear-gradient(135deg, #f59e0b, #ef4444)',
        },
    ];

    if (success) {
        return (
            <main ref={ref} style={{ paddingBottom: 56, position: 'relative', overflow: 'hidden' }}>
                <div className="gradient-mesh" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
                <FloatingShapes variant="auth" />
                <div className="container-main" style={{
                    position: 'relative', zIndex: 1, minHeight: '60vh',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px',
                }}>
                    <div className="card card-3d animate-tilt-in animate-glow" style={{ maxWidth: 420, width: '100%', padding: '52px 32px', textAlign: 'center' }}>
                        <div style={{
                            width: 56, height: 56, borderRadius: '50%', background: 'rgba(16,185,129,0.12)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
                        }}>
                            <FaCheckCircle style={{ color: '#10b981', fontSize: 24 }} />
                        </div>
                        <h2 style={{ fontSize: 22, fontWeight: 800 }}>{t('contact.successTitle')}</h2>
                        <p style={{ fontSize: 14, color: 'var(--color-text-muted)', marginTop: 10, lineHeight: 1.7 }}>
                            {t('contact.successMsg')}
                        </p>
                        <button onClick={() => setSuccess(false)} className="btn-primary" style={{ marginTop: 28, padding: '12px 28px', fontSize: 14 }}>
                            {t('contact.sendAnother')}
                        </button>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main ref={ref} style={{ paddingBottom: 56, position: 'relative', overflow: 'hidden' }}>
            <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.3 }} />
            <FloatingShapes variant="page" />

            <div className="container-main" style={{ position: 'relative', zIndex: 1 }}>
                {/* Header */}
                <div className="animate-fade-in" style={{ textAlign: 'center', paddingTop: 48, marginBottom: 40 }}>
                    <div className="section-badge" style={{ margin: '0 auto 18px' }}>💬 {t('contact.badge')}</div>
                    <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', fontWeight: 900 }}>
                        {t('contact.title')}
                    </h1>
                    <p style={{ fontSize: 15, color: 'var(--color-text-muted)', marginTop: 10, maxWidth: 480, margin: '10px auto 0' }}>
                        {t('contact.subtitle')}
                    </p>
                </div>

                {/* Contact Cards */}
                <div className="animate-fade-in delay-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginBottom: 40 }}>
                    {contactCards.map(({ icon: Icon, title, desc, grad }, i) => (
                        <Interactive3DModel key={i} rotationScale={2} depth={10}>
                            <div className="card-glass" style={{ padding: 24, textAlign: 'center', height: '100%', borderRadius: 20 }}>
                                <div className="icon-3d" style={{
                                    width: 48, height: 48, borderRadius: 14, background: grad,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px',
                                }}>
                                    <Icon style={{ color: 'white', fontSize: 18 }} />
                                </div>
                                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{title}</h3>
                                <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>{desc}</p>
                            </div>
                        </Interactive3DModel>
                    ))}
                </div>

                {/* Contact Form */}
                <Interactive3DModel rotationScale={0.8} depth={15}>
                    <div className="card-glass animate-tilt-in delay-2 animate-glow" style={{ maxWidth: 600, margin: '0 auto', padding: '40px 48px', borderRadius: 32 }}>
                        <div style={{ textAlign: 'center', marginBottom: 24 }}>
                            <div className="icon-3d gradient-primary animate-float" style={{
                                width: 48, height: 48, borderRadius: 14,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 14px', boxShadow: '0 8px 32px rgba(13,148,136,0.3)',
                            }}>
                                <HiChatBubbleLeftRight style={{ color: 'white', fontSize: 18 }} />
                            </div>
                            <h2 style={{ fontSize: 18, fontWeight: 800 }}>{t('contact.formTitle')}</h2>
                        </div>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                            {error && (
                                <div style={{
                                    background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.12)',
                                    color: '#f87171', padding: '12px 16px', borderRadius: 12, fontSize: 13,
                                    display: 'flex', alignItems: 'center', gap: 8,
                                }}>
                                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444', flexShrink: 0 }} /> {error}
                                </div>
                            )}

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        {t('auth.name')}
                                    </label>
                                    <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        placeholder="lansary el mehdi" required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        {t('auth.email')}
                                    </label>
                                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        placeholder="email@example.com" required />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    {t('contact.subject')}
                                </label>
                                <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                    placeholder={t('contact.subjectPlaceholder')} required />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    {t('contact.message')}
                                </label>
                                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    placeholder={t('contact.messagePlaceholder')} required rows={5}
                                    style={{ resize: 'vertical', minHeight: 120 }} />
                            </div>

                            <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', padding: '14px 0', marginTop: 4, fontSize: 15 }}>
                                {loading ? t('common.loading') : <><FaPaperPlane style={{ fontSize: 12 }} /> {t('contact.send')}</>}
                            </button>
                        </form>
                    </div>
                </Interactive3DModel>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .container-main > div:nth-child(3) {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </main>
    );
};

export default Contact;
