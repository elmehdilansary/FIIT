import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaSearch } from 'react-icons/fa';
import api from '../services/api';
import CourseCard from '../components/CourseCard';
import FloatingShapes from '../components/FloatingShapes';
import Interactive3DModel from '../components/Interactive3DModel';
import useScrollReveal from '../hooks/useScrollReveal';
import { motion } from 'framer-motion';

const Courses = () => {
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [category, setCategory] = useState(searchParams.get('category') || '');
    const [level, setLevel] = useState(searchParams.get('level') || '');
    const ref = useScrollReveal([courses]);

    const categories = ['development', 'design', 'marketing', 'business', 'data-science', 'languages'];
    const levels = ['beginner', 'intermediate', 'advanced'];

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const p = new URLSearchParams();
            if (search) p.set('search', search);
            if (category) p.set('category', category);
            if (level) p.set('level', level);
            const { data } = await api.get(`/courses?${p.toString()}`);
            setCourses(data.courses || []); setTotal(data.total || 0);
        } catch {
            // Keep last state on network/API errors.
        }
        setLoading(false);
    };

    // Search is intentionally submitted manually (on form submit), not on each keystroke.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => { fetchCourses(); }, [category, level]);
    const handleSearch = (e) => { e.preventDefault(); fetchCourses(); };

    return (
        <main ref={ref} style={{ paddingBottom: 56, position: 'relative', overflow: 'hidden' }}>
            <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.3 }} />
            <FloatingShapes variant="page" />

            <div className="container-main" style={{ position: 'relative', zIndex: 1 }}>
                {/* Header */}
                <div className="animate-fade-in" style={{ textAlign: 'center', paddingTop: 80, marginBottom: 56 }}>
                    <div className="section-badge" style={{ margin: '0 auto 24px' }}>✨ {t('nav.courses')}</div>
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, marginBottom: 16, letterSpacing: '-0.04em' }}>
                        {t('courses.title')}
                    </h1>
                    <p style={{ fontSize: 18, color: 'var(--color-text-muted)', maxWidth: 600, margin: '0 auto', fontWeight: 400 }}>{t('courses.subtitle')}</p>
                </div>

                {/* Filters Card */}
                <Interactive3DModel rotationScale={2} depth={20}>
                    <div className="card-glass animate-fade-in delay-1" style={{
                        padding: '32px', marginBottom: 48, borderRadius: 32,
                        background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                            <div style={{ flex: 1, minWidth: 300, position: 'relative' }}>
                                <FaSearch style={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-primary-light)', fontSize: 16 }} />
                                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t('courses.search')} style={{ paddingLeft: 56, height: 60, borderRadius: 18, fontSize: 16, background: 'rgba(2, 6, 23, 0.4)' }} />
                            </div>
                            <div style={{ display: 'flex', gap: 12 }}>
                                <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: 220, height: 60, borderRadius: 18, background: 'rgba(2, 6, 23, 0.4)' }}>
                                    <option value="">{t('courses.allCategories')}</option>
                                    {categories.map(c => <option key={c} value={c}>{t(`categories.${c}`)}</option>)}
                                </select>
                                <select value={level} onChange={(e) => setLevel(e.target.value)} style={{ width: 180, height: 60, borderRadius: 18, background: 'rgba(2, 6, 23, 0.4)' }}>
                                    <option value="">{t('courses.allLevels')}</option>
                                    {levels.map(l => <option key={l} value={l}>{t(`courses.${l}`)}</option>)}
                                </select>
                            </div>
                        </form>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                            <Pill active={!category} onClick={() => setCategory('')}>{t('courses.allCourses')}</Pill>
                            {categories.map(c => (
                                <Pill key={c} active={category === c} onClick={() => setCategory(c === category ? '' : c)}>{t(`categories.${c}`)}</Pill>
                            ))}
                        </div>
                    </div>
                </Interactive3DModel>

                {/* Count */}
                <p className="animate-fade-in delay-2" style={{ fontSize: 13, color: 'var(--color-text-dim)', marginBottom: 20 }}>
                    <span className="text-gradient" style={{ fontWeight: 800 }}>{total}</span> {t('courses.title').toLowerCase()}
                </p>

                {/* Grid */}
                {loading ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 18 }}>
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="card" style={{ overflow: 'hidden' }}>
                                <div className="animate-skeleton" style={{ height: 160, background: 'linear-gradient(135deg, var(--color-surface-light), var(--color-surface))' }} />
                                <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                                    <div className="animate-skeleton" style={{ height: 16, background: 'var(--color-surface-light)', borderRadius: 8, width: '70%' }} />
                                    <div className="animate-skeleton" style={{ height: 12, background: 'var(--color-surface-light)', borderRadius: 8, width: '100%' }} />
                                    <div className="animate-skeleton" style={{ height: 12, background: 'var(--color-surface-light)', borderRadius: 8, width: '45%' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : courses.length > 0 ? (
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
                        }}
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}
                    >
                        {courses.map((c, i) => (
                            <motion.div
                                key={c._id}
                                variants={{
                                    hidden: { opacity: 0, y: 30, scale: 0.95 },
                                    visible: { opacity: 1, y: 0, scale: 1 }
                                }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <CourseCard course={c} index={i} />
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <div className="card" style={{ textAlign: 'center', padding: '64px 24px' }}>
                        <p style={{ fontSize: 15, color: 'var(--color-text-muted)' }}>{t('courses.noCourses')}</p>
                        <p style={{ fontSize: 13, color: 'var(--color-text-dim)', marginTop: 8 }}>{t('courses.adjustFilters')}</p>
                    </div>
                )}
            </div>
        </main>
    );
};

const Pill = ({ active, onClick, children }) => (
    <button onClick={onClick} style={{
        padding: '8px 18px', borderRadius: 12, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
        transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
        background: active ? 'linear-gradient(135deg, #0d9488, #14b8a6)' : 'rgba(30,42,66,0.6)',
        color: active ? 'white' : 'var(--color-text-muted)',
        boxShadow: active ? '0 4px 16px rgba(13,148,136,0.3)' : 'none',
        transform: active ? 'scale(1.04)' : 'scale(1)',
    }}>{children}</button>
);

export default Courses;
