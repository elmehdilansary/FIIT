import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { FaUser, FaEnvelope, FaCalendarAlt, FaShieldAlt, FaKey, FaCamera, FaSave, FaArrowRight } from 'react-icons/fa';
import FloatingShapes from '../components/FloatingShapes';
import useScrollReveal from '../hooks/useScrollReveal';
import Interactive3DModel from '../components/Interactive3DModel';

const Profile = () => {
    const { t, i18n } = useTranslation();
    const { user, updateUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user?.name || '');
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef(null);
    const ref = useScrollReveal([user]);
    const memberSince = user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString(i18n.language, { month: 'long', year: 'numeric' })
        : t('profile.memberSinceFallback');

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('profilePicture', file);

        try {
            const { data } = await api.put('/auth/profile-picture', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            updateUser({ ...user, profilePicture: data.profilePicture });
        } catch (error) {
            console.error('Error uploading image:', error);
            alert(t('profile.uploadFailed'));
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async () => {
        try {
            const { data } = await api.put('/auth/profile', { name });
            updateUser(data);
            setIsEditing(false);
        } catch (error) {
            console.error('Error updating profile:', error);
            alert(t('profile.updateFailed'));
        }
    };

    return (
        <main ref={ref} style={{ paddingBottom: 80, position: 'relative', overflow: 'hidden' }}>
            <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.2 }} />
            <FloatingShapes variant="page" />

            <div className="container-main" style={{ position: 'relative', zIndex: 1, paddingTop: 40 }}>
                <div style={{ maxWidth: 800, margin: '0 auto' }}>

                    {/* Header */}
                    <div style={{ marginBottom: 40, textAlign: 'center' }}>
                        <div style={{ position: 'relative', width: 120, height: 120, margin: '0 auto 24px' }}>
                            <div className="gradient-primary animate-glow" style={{ width: '100%', height: '100%', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, color: 'white', fontWeight: 900, overflow: 'hidden', border: '4px solid rgba(255,255,255,0.1)' }}>
                                {user?.profilePicture ? (
                                    <img
                                        src={user.profilePicture}
                                        alt={user.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    user?.name?.charAt(0).toUpperCase()
                                )}
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                style={{ display: 'none' }}
                                accept="image/*"
                            />
                            <button
                                onClick={() => fileInputRef.current.click()}
                                disabled={uploading}
                                style={{
                                    position: 'absolute', bottom: 0, right: 0, width: 36, height: 36,
                                    borderRadius: '50%', background: 'var(--color-dark-light)',
                                    border: '1px solid var(--color-border)', color: 'white',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: uploading ? 'not-allowed' : 'pointer',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-primary)'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'var(--color-dark-light)'}
                            >
                                <FaCamera size={14} style={{ opacity: uploading ? 0.5 : 1 }} />
                            </button>
                        </div>
                        <h1 style={{ fontSize: 32, fontWeight: 900, marginBottom: 8 }}>{user?.name}</h1>
                        <p style={{ color: 'var(--color-text-dim)', fontSize: 15 }}>{t('profile.subtitle')}</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 24 }}>

                        {/* Summary Sidebar */}
                        <div className="reveal">
                            <Interactive3DModel rotationScale={2} depth={15}>
                                <div className="card-glass" style={{ padding: 32, borderRadius: 24 }}>
                                    <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24, paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{t('profile.quickInfo')}</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(45, 212, 191, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <FaEnvelope style={{ color: 'var(--color-primary-light)', fontSize: 16 }} />
                                            </div>
                                            <div>
                                                <p style={{ fontSize: 11, color: 'var(--color-text-dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('auth.email')}</p>
                                                <p style={{ fontSize: 14, fontWeight: 600 }}>{user?.email}</p>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <FaCalendarAlt style={{ color: '#6366f1', fontSize: 16 }} />
                                            </div>
                                            <div>
                                                <p style={{ fontSize: 11, color: 'var(--color-text-dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('profile.memberSince')}</p>
                                                <p style={{ fontSize: 14, fontWeight: 600 }}>{memberSince}</p>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <FaShieldAlt style={{ color: '#10b981', fontSize: 16 }} />
                                            </div>
                                            <div>
                                                <p style={{ fontSize: 11, color: 'var(--color-text-dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('profile.accountStatus')}</p>
                                                <p style={{ fontSize: 14, color: '#10b981', fontWeight: 800 }}>{t('profile.verified')}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ marginTop: 32, padding: 20, borderRadius: 16, background: 'rgba(15, 23, 42, 0.4)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <p style={{ fontSize: 12, color: 'var(--color-text-dim)', textAlign: 'center' }}>{t('profile.learningProgress')}</p>
                                        <div style={{ height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3, margin: '12px 0 8px', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: '85%', background: 'var(--color-primary-light)', borderRadius: 3 }} />
                                        </div>
                                        <p style={{ fontSize: 11, color: 'white', textAlign: 'center', fontWeight: 700 }}>{t('profile.professionalScore', { score: 85 })}</p>
                                    </div>
                                </div>
                            </Interactive3DModel>
                        </div>

                        <div className="reveal delay-1">
                            <Interactive3DModel rotationScale={0.8} depth={10}>
                                <div className="card-glass" style={{ padding: 40, borderRadius: 24 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                                        <h3 style={{ fontSize: 20, fontWeight: 800 }}>{t('profile.accountDetails')}</h3>
                                        {!isEditing && (
                                            <button onClick={() => setIsEditing(true)} className="btn-secondary" style={{ padding: '10px 20px', fontSize: 13, borderRadius: 12 }}>
                                                {t('profile.editProfile')}
                                            </button>
                                        )}
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                                        <div>
                                            <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 10, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('auth.name')}</label>
                                            <div style={{ position: 'relative' }}>
                                                <FaUser style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-primary-light)', fontSize: 14 }} />
                                                <input
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    disabled={!isEditing}
                                                    style={{
                                                        width: '100%', padding: '14px 14px 14px 48px', borderRadius: 14,
                                                        background: isEditing ? 'rgba(255,255,255,0.04)' : 'transparent',
                                                        border: isEditing ? '1px solid var(--color-primary-light)' : '1px solid rgba(255,255,255,0.08)',
                                                        color: 'white', fontSize: 15, outline: 'none', transition: 'all 0.3s'
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 10, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('profile.emailAddress')}</label>
                                            <div style={{ position: 'relative' }}>
                                                <FaEnvelope style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.2)', fontSize: 14 }} />
                                                <input
                                                    type="email"
                                                    value={user?.email}
                                                    disabled
                                                    style={{
                                                        width: '100%', padding: '14px 14px 14px 48px', borderRadius: 14,
                                                        background: 'transparent', border: '1px solid rgba(255,255,255,0.05)',
                                                        color: 'var(--color-text-dim)', fontSize: 15, cursor: 'not-allowed'
                                                    }}
                                                />
                                            </div>
                                            <p style={{ fontSize: 11, color: 'var(--color-text-dim)', marginTop: 8, opacity: 0.6 }}>{t('profile.emailLocked')}</p>
                                        </div>

                                        {isEditing && (
                                            <div style={{ paddingTop: 10, display: 'flex', gap: 12 }}>
                                                <button onClick={handleSave} className="btn-primary" style={{ flex: 1, padding: 14, borderRadius: 14 }}>
                                                    <FaSave /> {t('profile.saveChanges')}
                                                </button>
                                                <button onClick={() => setIsEditing(false)} className="btn-secondary" style={{ flex: 1, padding: 14, borderRadius: 14 }}>
                                                    {t('common.cancel')}
                                                </button>
                                            </div>
                                        )}

                                        {!isEditing && (
                                            <div style={{ marginTop: 12, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                                <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 20, color: 'var(--color-text-muted)' }}>{t('profile.securitySettings')}</h4>
                                                <button className="card-glass" style={{ width: '100%', textAlign: 'left', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', transition: 'all 0.3s', borderRadius: 16, border: '1px solid rgba(255,255,255,0.05)' }}
                                                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'var(--color-primary-light)'; }}
                                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; }}>
                                                    <div className="icon-3d" style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                        <FaKey style={{ color: '#f59e0b', fontSize: 14 }} />
                                                    </div>
                                                    <div style={{ flex: 1 }}>
                                                        <p style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>{t('profile.changePassword')}</p>
                                                        <p style={{ fontSize: 11, color: 'var(--color-text-dim)' }}>{t('profile.changePasswordHint')}</p>
                                                    </div>
                                                    <FaArrowRight style={{ color: 'var(--color-text-dim)', fontSize: 12 }} />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Interactive3DModel>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Profile;
