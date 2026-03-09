import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();

    const langs = [
        { code: 'fr', label: 'FR' },
        { code: 'ar', label: 'AR' },
        { code: 'en', label: 'EN' },
    ];

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(42,53,69,0.4)', borderRadius: 8, padding: 3 }}>
            {langs.map(({ code, label }) => (
                <button key={code} onClick={() => i18n.changeLanguage(code)} style={{
                    padding: '5px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, border: 'none', cursor: 'pointer',
                    transition: 'all 0.2s',
                    background: i18n.language === code ? 'var(--color-primary)' : 'transparent',
                    color: i18n.language === code ? 'white' : 'var(--color-text-dim)',
                }}
                    onMouseEnter={(e) => { if (i18n.language !== code) e.target.style.color = 'var(--color-text)'; }}
                    onMouseLeave={(e) => { if (i18n.language !== code) e.target.style.color = 'var(--color-text-dim)'; }}>
                    {label}
                </button>
            ))}
        </div>
    );
};

export default LanguageSwitcher;
