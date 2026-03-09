import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer style={{
            background: 'var(--color-surface)',
            borderTop: '1px solid var(--color-border-light)',
            marginTop: 0,
        }}>
            <div className="container-main" style={{ paddingTop: 48, paddingBottom: 32, position: 'relative', zIndex: 1 }}>
                {/* Grid */}
                <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr', gap: 40 }}>

                    {/* Brand */}
                    <div>
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', marginBottom: 14 }}>
                            <div style={{ width: 180, height: 50, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <img src="/logo.png" alt="TaalimPro Logo" style={{ height: 120, width: 'auto', maxWidth: '100%', flexShrink: 1, objectFit: 'contain', mixBlendMode: 'screen', filter: 'brightness(1.1) contrast(1.1)' }} />
                            </div>
                        </Link>
                        <p style={{ fontSize: 13, color: 'var(--color-text-dim)', lineHeight: 1.7, maxWidth: 240, marginBottom: 18 }}>
                            {t('footer.description')}
                        </p>
                        <div style={{ display: 'flex', gap: 8 }}>
                            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                                <a key={i} href="#" style={{
                                    width: 34, height: 34, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    background: 'rgba(42,53,69,0.5)', border: '1px solid var(--color-border)',
                                    color: 'var(--color-text-dim)', fontSize: 12, transition: 'all 0.2s', textDecoration: 'none',
                                }}
                                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(13,148,136,0.15)'; e.currentTarget.style.color = 'var(--color-primary-light)'; e.currentTarget.style.borderColor = 'rgba(13,148,136,0.3)'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(42,53,69,0.5)'; e.currentTarget.style.color = 'var(--color-text-dim)'; e.currentTarget.style.borderColor = 'var(--color-border)'; }}>
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                            {t('footer.quickLinks')}
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {[{ to: '/', l: t('nav.home') }, { to: '/courses', l: t('nav.courses') }, { to: '/centers', l: t('nav.centers') }, { to: '/about', l: t('nav.about') }, { to: '/contact', l: t('nav.contact') }, { to: '/dashboard', l: t('nav.dashboard') }].map(({ to, l }) => (
                                <Link key={to} to={to} style={{ fontSize: 13, color: 'var(--color-text-dim)', textDecoration: 'none', transition: 'color 0.2s' }}
                                    onMouseEnter={(e) => e.target.style.color = 'var(--color-primary-light)'}
                                    onMouseLeave={(e) => e.target.style.color = 'var(--color-text-dim)'}>
                                    {l}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                            {t('footer.categories')}
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {['development', 'design', 'marketing', 'business', 'data-science'].map(c => (
                                <Link key={c} to={`/courses?category=${c}`} style={{ fontSize: 13, color: 'var(--color-text-dim)', textDecoration: 'none', transition: 'color 0.2s' }}
                                    onMouseEnter={(e) => e.target.style.color = 'var(--color-primary-light)'}
                                    onMouseLeave={(e) => e.target.style.color = 'var(--color-text-dim)'}>
                                    {t(`categories.${c}`)}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                            {t('footer.contact')}
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {[
                                { icon: FaEnvelope, text: 'contact@taalimpro.ma', color: 'var(--color-primary-light)' },
                                { icon: FaPhone, text: '+212 5XX XXX XXX', color: 'var(--color-primary-light)' },
                                { icon: FaMapMarkerAlt, text: t('footer.address'), color: 'var(--color-primary-light)' },
                            ].map(({ icon: Icon, text, color }, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--color-text-dim)' }}>
                                    <Icon style={{ color, fontSize: 11, flexShrink: 0 }} />
                                    <span>{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div style={{ marginTop: 32, paddingTop: 20, borderTop: '1px solid var(--color-border)', textAlign: 'center' }}>
                    <p style={{ fontSize: 12, color: 'var(--color-text-dim)' }}>
                        © {new Date().getFullYear()} TaalimPro. {t('footer.rights')}
                    </p>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
