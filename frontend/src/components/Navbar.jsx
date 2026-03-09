import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaGraduationCap } from 'react-icons/fa';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
    const { t } = useTranslation();
    const { user, logout } = useAuth();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => setIsOpen(false), [location]);

    const active = (path) => location.pathname === path;

    const links = [
        { to: '/', label: t('nav.home') },
        { to: '/courses', label: t('nav.courses') },
        { to: '/centers', label: t('nav.centers') },
        { to: '/about', label: t('nav.about') },
        { to: '/contact', label: t('nav.contact') },
    ];
    if (user) links.push({ to: '/dashboard', label: t('nav.dashboard') });

    return (
        <>
            {/* Spacer */}
            <div style={{ height: 64 }} />

            <nav style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
                height: scrolled ? 76 : 90,
                display: 'flex', alignItems: 'center',
                background: scrolled ? 'rgba(2, 6, 23, 0.8)' : 'transparent',
                backdropFilter: scrolled ? 'blur(20px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
                transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            }}>
                <div className="container-main" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

                    {/* ── Logo ── */}
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', flexShrink: 0, textDecoration: 'none', gap: '10px' }}>
                        <img src="/logo.png" alt="TaalimPro Logo" style={{ height: 42, width: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 2px 8px rgba(45, 212, 191, 0.4))' }} />
                        <span style={{ fontSize: '22px', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '0.5px' }}>
                            TAALIM<span style={{ color: 'var(--color-primary-light)' }}>PRO</span>
                        </span>
                    </Link>

                    {/* ── Desktop Navigation Links ── */}
                    <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        {links.map(({ to, label }) => (
                            <Link key={to} to={to} style={{
                                padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500, textDecoration: 'none',
                                transition: 'all 0.2s',
                                color: active(to) ? 'var(--color-primary-light)' : 'var(--color-text-muted)',
                                background: active(to) ? 'rgba(13,148,136,0.1)' : 'transparent',
                            }}
                                onMouseEnter={(e) => { if (!active(to)) { e.target.style.color = 'var(--color-text)'; e.target.style.background = 'rgba(42,53,69,0.4)'; } }}
                                onMouseLeave={(e) => { if (!active(to)) { e.target.style.color = 'var(--color-text-muted)'; e.target.style.background = 'transparent'; } }}>
                                {label}
                            </Link>
                        ))}
                    </div>

                    {/* ── Desktop Right Section ── */}
                    <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <LanguageSwitcher />

                        {/* Separator */}
                        <div style={{ width: 1, height: 20, background: 'var(--color-border-light)' }} />

                        {user ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
                                    <div className="gradient-accent" style={{ width: 30, height: 30, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: 'white', fontWeight: 700, overflow: 'hidden' }}>
                                        {user?.profilePicture ? (
                                            <img src={user.profilePicture} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            user.name?.charAt(0)?.toUpperCase()
                                        )}
                                    </div>
                                    <span style={{ fontSize: 13, color: 'var(--color-text-muted)', fontWeight: 500 }}>{user.name?.split(' ')[0]}</span>
                                </Link>
                                <button onClick={logout} style={{
                                    fontSize: 12, color: 'var(--color-text-dim)', background: 'none', border: 'none', cursor: 'pointer',
                                    padding: '6px 12px', borderRadius: 6, transition: 'all 0.2s',
                                }}
                                    onMouseEnter={(e) => { e.target.style.color = '#f87171'; e.target.style.background = 'rgba(244,63,94,0.08)'; }}
                                    onMouseLeave={(e) => { e.target.style.color = 'var(--color-text-dim)'; e.target.style.background = 'none'; }}>
                                    {t('nav.logout')}
                                </button>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <Link to="/login" style={{
                                    fontSize: 13, fontWeight: 500, color: 'var(--color-text-muted)', textDecoration: 'none',
                                    padding: '7px 14px', borderRadius: 8, transition: 'all 0.2s',
                                }}
                                    onMouseEnter={(e) => { e.target.style.color = 'var(--color-text)'; e.target.style.background = 'rgba(42,53,69,0.4)'; }}
                                    onMouseLeave={(e) => { e.target.style.color = 'var(--color-text-muted)'; e.target.style.background = 'transparent'; }}>
                                    {t('nav.login')}
                                </Link>
                                <Link to="/register" className="gradient-primary" style={{
                                    fontSize: 13, fontWeight: 600, color: 'white', textDecoration: 'none',
                                    padding: '7px 20px', borderRadius: 8, transition: 'opacity 0.2s',
                                }}
                                    onMouseEnter={(e) => e.target.style.opacity = '0.85'}
                                    onMouseLeave={(e) => e.target.style.opacity = '1'}>
                                    {t('nav.register')}
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* ── Mobile Hamburger ── */}
                    <button className="nav-mobile-btn" onClick={() => setIsOpen(!isOpen)} style={{
                        display: 'none', padding: 8, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)',
                    }}>
                        {isOpen ? <HiX size={22} /> : <HiMenu size={22} />}
                    </button>
                </div>
            </nav>

            {/* ── Mobile Dropdown ── */}
            {isOpen && (
                <div className="nav-mobile-menu" style={{
                    position: 'fixed', top: 64, left: 0, right: 0, zIndex: 40,
                    background: 'var(--color-dark-light)', borderBottom: '1px solid var(--color-border)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.4)', display: 'none',
                }}>
                    <div className="container-main" style={{ padding: '16px 24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            {links.map(({ to, label }) => (
                                <Link key={to} to={to} style={{
                                    padding: '10px 14px', borderRadius: 8, fontSize: 14, textDecoration: 'none',
                                    color: active(to) ? 'var(--color-primary-light)' : 'var(--color-text-muted)',
                                    background: active(to) ? 'rgba(13,148,136,0.1)' : 'transparent',
                                }}>
                                    {label}
                                </Link>
                            ))}
                        </div>
                        <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                            <LanguageSwitcher />
                            {user ? (
                                <button onClick={logout} style={{ fontSize: 13, color: 'var(--color-text-dim)', background: 'none', border: 'none', cursor: 'pointer' }}>
                                    {t('nav.logout')}
                                </button>
                            ) : (
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <Link to="/login" style={{ fontSize: 13, color: 'var(--color-text-muted)', textDecoration: 'none', padding: '8px 14px' }}>
                                        {t('nav.login')}
                                    </Link>
                                    <Link to="/register" className="gradient-primary" style={{ fontSize: 13, fontWeight: 600, color: 'white', textDecoration: 'none', padding: '8px 18px', borderRadius: 8 }}>
                                        {t('nav.register')}
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
          .nav-mobile-menu { display: block !important; }
        }
      `}</style>
        </>
    );
};

export default Navbar;
