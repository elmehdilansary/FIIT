import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { FaGraduationCap, FaHeart, FaCertificate, FaDownload, FaClock, FaUsers, FaStar, FaArrowRight, FaFilePdf, FaPlayCircle, FaChartLine, FaTrophy, FaCalendarAlt } from 'react-icons/fa';
import { HiLightningBolt, HiAcademicCap, HiSparkles, HiFire } from 'react-icons/hi';
import api from '../services/api';
import FloatingShapes from '../components/FloatingShapes';
import Interactive3DModel from '../components/Interactive3DModel';
import useScrollReveal from '../hooks/useScrollReveal';
import CountUp from '../components/CountUp';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const getCourseProgress = (courseId = '') => {
    const seed = String(courseId)
        .split('')
        .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return 20 + (seed % 41);
};

const Dashboard = () => {
    const { t, i18n } = useTranslation();
    const { user } = useAuth();
    const lang = i18n.language;
    const [tab, setTab] = useState('courses');
    const [enrollments, setEnrollments] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const ref = useScrollReveal([enrollments, favorites, tab]);

    useEffect(() => {
        const load = async () => {
            try {
                const [e, f] = await Promise.all([api.get('/payments/enrollments'), api.get('/favorites')]);
                setEnrollments(e.data?.filter(en => en && en.course) || []); setFavorites(f.data?.filter(c => c && c._id) || []);
            } catch {
                // Keep empty state if dashboard data fails to load.
            }
            setLoading(false);
        };
        load();
    }, []);

    const exportToPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(22);
        doc.setTextColor(13, 148, 136); // Primary Color
        doc.text(t('dashboard.pdf.title'), 20, 20);

        doc.setFontSize(12);
        doc.setTextColor(100, 116, 139);
        doc.text(`${t('dashboard.pdf.student')}: ${user?.name}`, 20, 30);
        doc.text(`${t('dashboard.pdf.email')}: ${user?.email}`, 20, 36);
        doc.text(`${t('dashboard.pdf.date')}: ${new Date().toLocaleDateString()}`, 20, 42);

        doc.autoTable({
            startY: 50,
            head: [[t('dashboard.pdf.courseTitle'), t('dashboard.pdf.enrollmentDate'), t('dashboard.pdf.status')]],
            body: enrollments.map(e => [
                e.course?.title?.[lang] || e.course?.title?.fr,
                new Date(e.createdAt).toLocaleDateString(),
                t('dashboard.pdf.enrolled')
            ]),
            theme: 'grid',
            headStyles: { fillColor: [13, 148, 136] }
        });
        doc.save(`${user?.name}_TaalimPro_Portfolio.pdf`);
    };

    const handleDownloadCertificate = async (enrollmentId, courseTitle) => {
        try {
            const response = await api.get(`/certificates/${enrollmentId}`, {
                responseType: 'blob',
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Certificate_${courseTitle.replace(/\s+/g, '_')}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download error:', error);
        }
    };

    const stats = [
        { label: t('stats.courses'), value: enrollments.length, icon: FaGraduationCap, color: '#0d9488' },
        { label: t('stats.hours') || 'Hours', value: enrollments.reduce((acc, e) => acc + parseInt(e.course?.duration || 0), 0), icon: FaClock, color: '#6366f1' },
        { label: t('stats.certificates'), value: enrollments.length, icon: FaCertificate, color: '#f59e0b' },
    ];

    const tabs = [
        { key: 'courses', label: t('dashboard.myCourses'), icon: FaGraduationCap, count: enrollments.length },
        { key: 'favorites', label: t('dashboard.favorites'), icon: FaHeart, count: favorites.length },
        { key: 'certificates', label: t('dashboard.certificates'), icon: FaCertificate, count: enrollments.length },
    ];

    const activityData = [
        { day: t('dashboard.days.mon'), hours: 2.5 },
        { day: t('dashboard.days.tue'), hours: 4.2 },
        { day: t('dashboard.days.wed'), hours: 1.8 },
        { day: t('dashboard.days.thu'), hours: 5.5 },
        { day: t('dashboard.days.fri'), hours: 3.0 },
        { day: t('dashboard.days.sat'), hours: 0.8 },
        { day: t('dashboard.days.sun'), hours: 2.2 },
    ];

    const achievements = [
        { icon: HiLightningBolt, title: t('dashboard.achievements.quickLearner.title'), desc: t('dashboard.achievements.quickLearner.desc'), progress: 100, color: '#f59e0b' },
        { icon: FaStar, title: t('dashboard.achievements.topScorer.title'), desc: t('dashboard.achievements.topScorer.desc'), progress: 40, color: '#0d9488' },
        { icon: HiAcademicCap, title: t('dashboard.achievements.certCollector.title'), desc: t('dashboard.achievements.certCollector.desc'), progress: 66, color: '#6366f1' },
    ];

    const memberSinceYear = user?.createdAt ? new Date(user.createdAt).getFullYear() : 2024;

    return (
        <main ref={ref} style={{ minHeight: '100vh', display: 'flex', background: 'var(--color-dark)', position: 'relative', overflow: 'hidden' }}>
            <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.2 }} />
            <FloatingShapes variant="page" />

            {/* ═══ SIDEBAR ═══ */}
            <aside className="card-glass" style={{
                width: 280, height: '100vh', position: 'sticky', top: 0,
                borderRight: '1px solid rgba(255,255,255,0.05)',
                padding: '32px 20px', display: 'flex', flexDirection: 'column', gap: 40,
                zIndex: 10, borderRadius: 0, background: 'rgba(15, 23, 42, 0.6)'
            }}>
                <div>
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32, paddingInline: 12, textDecoration: 'none' }}>
                        <img src="/logo.png" alt="TaalimPro Logo" style={{ height: 32, width: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 2px 8px rgba(45, 212, 191, 0.4))' }} />
                        <span style={{ fontSize: '18px', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '0.5px' }}>
                            TAALIM<span style={{ color: 'var(--color-primary-light)' }}>PRO</span>
                        </span>
                    </Link>

                    <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {tabs.map(({ key, label, icon: Icon, count }) => (
                            <button key={key} onClick={() => setTab(key)} style={{
                                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                                borderRadius: 12, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
                                transition: 'all 0.3s', width: '100%', textAlign: 'left',
                                background: tab === key ? 'rgba(45, 212, 191, 0.1)' : 'transparent',
                                color: tab === key ? 'var(--color-primary-light)' : 'var(--color-text-dim)',
                            }}>
                                <Icon style={{ fontSize: 16 }} />
                                <span style={{ flex: 1 }}>{label}</span>
                                {count > 0 && <span style={{ fontSize: 10, opacity: 0.6 }}>{count}</span>}
                            </button>
                        ))}
                    </nav>
                </div>

                <div>
                    <p style={{ fontSize: 11, color: 'var(--color-text-dim)', textTransform: 'uppercase', letterSpacing: '0.1em', paddingInline: 12, marginBottom: 16, fontWeight: 700 }}>{t('dashboard.learningStats')}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingInline: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: 13, color: 'white' }}>{t('dashboard.rankGold')}</span>
                            <FaTrophy style={{ color: '#fbbf24', fontSize: 14 }} />
                        </div>
                        <div style={{ height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden' }}>
                            <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} transition={{ duration: 1 }} style={{ height: '100%', background: 'var(--color-primary-light)', borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 11, color: 'var(--color-text-dim)' }}>{t('dashboard.xpToNext', { current: 750, total: 1000 })}</span>
                    </div>
                </div>

                <div style={{ marginTop: 'auto', paddingInline: 12 }}>
                    <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: 'var(--color-dark)' }}>
                            {user?.name?.[0]}
                        </div>
                        <div style={{ overflow: 'hidden' }}>
                            <p style={{ fontSize: 14, fontWeight: 700, color: 'white', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{user?.name}</p>
                            <p style={{ fontSize: 11, color: 'var(--color-text-dim)' }}>{t('dashboard.memberSince', { year: memberSinceYear })}</p>
                        </div>
                    </Link>
                </div>
            </aside>

            {/* ═══ MAIN CONTENT ═══ */}
            <div style={{ flex: 1, height: '100vh', overflowY: 'auto', padding: '40px 60px' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
                    <div>
                        <h1 style={{ fontSize: 32, fontWeight: 900, color: 'white' }}>{t('dashboard.welcomeBack')}, <span className="text-gradient-animated">{user?.name?.split(' ')[0]}</span></h1>
                        <p style={{ color: 'var(--color-text-dim)', marginTop: 4 }}>{t('dashboard.activeCourses', { count: enrollments.length })}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 16 }}>
                        <Interactive3DModel rotationScale={2} depth={10}>
                            <button onClick={exportToPDF} className="btn-secondary" style={{ padding: '12px 20px', fontSize: 14, borderRadius: 14 }}>
                                <FaFilePdf /> {t('dashboard.export')}
                            </button>
                        </Interactive3DModel>
                        <Interactive3DModel rotationScale={2} depth={10}>
                            <Link to="/courses" className="btn-primary" style={{ padding: '12px 20px', fontSize: 14, borderRadius: 14 }}>
                                <HiSparkles /> {t('dashboard.exploreAll')}
                            </Link>
                        </Interactive3DModel>
                    </div>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: 32 }}>
                    {/* Left Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                        {/* ═══ ACTIVITY OVERVIEW ═══ */}
                        <div className="card-glass" style={{ padding: 32, borderRadius: 24 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                                <h3 style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <FaChartLine style={{ color: 'var(--color-primary-light)' }} /> {t('dashboard.learningActivity')}
                                </h3>
                                <div style={{ fontSize: 13, color: 'var(--color-text-dim)', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: 8 }}>
                                    {t('dashboard.thisWeek')}: <span style={{ color: 'white', fontWeight: 700 }}>20.2h</span>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12, height: 180, alignItems: 'flex-end', paddingBottom: 20 }}>
                                {activityData.map((d, i) => (
                                    <div key={d.day} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                                        <div style={{ position: 'relative', width: '100%', maxWidth: 40 }}>
                                            <motion.div
                                                initial={{ height: 0 }}
                                                animate={{ height: `${(d.hours / 6) * 100}%` }}
                                                transition={{ duration: 1, delay: i * 0.1 }}
                                                className="gradient-primary"
                                                style={{ width: '100%', borderRadius: '8px 8px 4px 4px', position: 'relative' }}
                                            >
                                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(255,255,255,0.2), transparent)' }} />
                                            </motion.div>
                                        </div>
                                        <span style={{ fontSize: 11, color: 'var(--color-text-dim)', fontWeight: 600 }}>{d.day}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ═══ CURRENT TAB CONTENT ═══ */}
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                                <h3 style={{ fontSize: 20, fontWeight: 800 }}>{tabs.find(t => t.key === tab)?.label}</h3>
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={tab}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {loading ? (
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                                            {[1, 2].map(i => <SkeletonCourse key={i} />)}
                                        </div>
                                    ) : tab === 'courses' ? (
                                        enrollments.length > 0 ? (
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                                                {enrollments.map((e, i) => (
                                                    <CourseProgressCard key={e._id} course={e.course} delay={i * 0.08} lang={lang} />
                                                ))}
                                            </div>
                                        ) : <EmptyState text={t('dashboard.noCourses')} />
                                    ) : tab === 'favorites' ? (
                                        favorites.length > 0 ? (
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                                                {favorites.map((c, i) => (
                                                    <Link key={c._id} to={`/courses/${c._id}`} style={{ textDecoration: 'none' }}>
                                                        <Interactive3DModel rotationScale={2} depth={15}>
                                                            <div className="card-glass reveal-pop" data-delay={i * 0.08} style={{ overflow: 'hidden', padding: 0, borderRadius: '20px' }}>
                                                                <div style={{ height: 140, overflow: 'hidden' }}>
                                                                    <img src={c.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                                </div>
                                                                <div style={{ padding: 20 }}>
                                                                    <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8, color: 'var(--color-text)' }}>{c.title?.[lang] || c.title?.fr}</h3>
                                                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--color-text-dim)' }}>
                                                                        <span>{c.price} MAD</span>
                                                                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FaUsers style={{ fontSize: 11 }} /> {c.studentsCount}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </Interactive3DModel>
                                                    </Link>
                                                ))}
                                            </div>
                                        ) : <EmptyState text={t('dashboard.noFavorites')} />
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                            {enrollments.map((e) => (
                                                <Interactive3DModel
                                                    key={e._id}
                                                    rotationScale={1.2}
                                                    depth={10}
                                                    className="w-full"
                                                >
                                                    <div className="card-glass" style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'space-between',
                                                        padding: '24px 32px',
                                                        borderRadius: '20px',
                                                        marginBottom: 16
                                                    }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                                                            <div className="icon-3d gradient-accent" style={{ width: 52, height: 52, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                                <FaCertificate style={{ color: 'white', fontSize: 18 }} />
                                                            </div>
                                                            <div>
                                                                <p style={{ fontSize: 16, fontWeight: 700 }}>{t('dashboard.certificateTitle')}</p>
                                                                <p style={{ fontSize: 13, color: 'var(--color-text-dim)', marginTop: 4 }}>{t('dashboard.forCompleting')} <span className="text-gradient" style={{ fontWeight: 600 }}>{e.course?.title?.[lang] || e.course?.title?.fr}</span></p>
                                                            </div>
                                                        </div>
                                                        <button
                                                            onClick={() => handleDownloadCertificate(e._id, e.course?.title?.[lang] || e.course?.title?.fr)}
                                                            className="btn-primary"
                                                            style={{ padding: '12px 24px', fontSize: 14 }}
                                                        >
                                                            <FaDownload style={{ fontSize: 12 }} /> {t('dashboard.downloadPdf')}
                                                        </button>
                                                    </div>
                                                </Interactive3DModel>
                                            ))}
                                            {enrollments.length === 0 && <EmptyState text={t('dashboard.noCourses')} />}
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                        {/* ═══ STATS CARDS ═══ */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                            {stats.map((s, i) => (
                                <Interactive3DModel key={i} rotationScale={3} depth={15}>
                                    <div className="card-glass" style={{ padding: '24px 20px', borderRadius: 20, textAlign: 'center' }}>
                                        <div className="icon-3d" style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                                            <s.icon style={{ color: s.color, fontSize: 16 }} />
                                        </div>
                                        <p style={{ fontSize: 24, fontWeight: 900, lineHeight: 1 }}>
                                            <CountUp end={s.value.toString()} />
                                        </p>
                                        <p style={{ fontSize: 11, color: 'var(--color-text-dim)', fontWeight: 600, marginTop: 4 }}>{s.label}</p>
                                    </div>
                                </Interactive3DModel>
                            ))}
                        </div>

                        {/* ═══ ACHIEVEMENTS ═══ */}
                        <div className="card-glass" style={{ padding: 28, borderRadius: 24 }}>
                            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
                                <HiFire style={{ color: '#fbbf24' }} /> {t('dashboard.achievements.title')}
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {achievements.map((ach, i) => (
                                    <div key={i} style={{ display: 'flex', gap: 14 }}>
                                        <div style={{
                                            width: 44, height: 44, borderRadius: 12,
                                            background: ach.progress === 100 ? ach.color : 'rgba(255,255,255,0.03)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                            color: ach.progress === 100 ? 'white' : 'var(--color-text-dim)',
                                            border: '1px solid rgba(255,255,255,0.05)'
                                        }}>
                                            <ach.icon style={{ fontSize: 18 }} />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                                <p style={{ fontSize: 14, fontWeight: 700, color: ach.progress === 100 ? 'white' : 'var(--color-text-muted)' }}>{ach.title}</p>
                                                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-dim)' }}>{ach.progress}%</span>
                                            </div>
                                            <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2, overflow: 'hidden' }}>
                                                <motion.div initial={{ width: 0 }} animate={{ width: `${ach.progress}%` }} transition={{ duration: 1, delay: i * 0.1 }} style={{ height: '100%', background: ach.color, borderRadius: 2 }} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ═══ UPCOMING LESSONS ═══ */}
                        <div className="card-glass" style={{ padding: 28, borderRadius: 24 }}>
                            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
                                <FaCalendarAlt style={{ color: 'var(--color-primary-light)' }} /> {t('dashboard.studyPlan')}
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                {enrollments.slice(0, 2).map((e, i) => (
                                    <div key={i} style={{
                                        padding: 14, borderRadius: 16, background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden'
                                    }}>
                                        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: 'var(--color-primary-light)' }} />
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                                            <span style={{ fontSize: 11, color: 'var(--color-primary-light)', fontWeight: 700 }}>{t('dashboard.nextLesson')}</span>
                                            <span style={{ fontSize: 10, color: 'var(--color-text-dim)' }}>{t('dashboard.tomorrow')}</span>
                                        </div>
                                        <p style={{ fontSize: 13, fontWeight: 700, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {e.course?.title?.[lang] || e.course?.title?.fr}
                                        </p>
                                    </div>
                                ))}
                                {enrollments.length === 0 && <p style={{ fontSize: 13, color: 'var(--color-text-dim)', textAlign: 'center' }}>{t('dashboard.noActivePlan')}</p>}
                            </div>
                            <Link to="/courses" className="btn-secondary" style={{ width: '100%', marginTop: 20, padding: '10px', fontSize: 12, justifyContent: 'center', borderRadius: 12 }}>
                                {t('dashboard.detailedCalendar')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main >
    );
};

const CourseProgressCard = ({ course, delay, lang }) => {
    const { t } = useTranslation();
    const progress = getCourseProgress(course?._id);
    return (
        <Link to={`/player/${course?._id}`} className="reveal" data-delay={delay} style={{ textDecoration: 'none' }}>
            <div className="card card-3d animate-glow" style={{ overflow: 'hidden', transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)' }}>
                <div style={{ position: 'relative', height: 160, overflow: 'hidden' }}>
                    <img src={course?.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.8), transparent)' }} />
                    <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
                        <div className="icon-3d gradient-primary" style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <FaPlayCircle style={{ color: 'white', fontSize: 14 }} />
                        </div>
                    </div>
                </div>
                <div style={{ padding: 20 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text)', marginBottom: 16, height: 40, overflow: 'hidden' }}>{course?.title?.[lang] || course?.title?.fr}</h3>

                    <div style={{ marginBottom: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-dim)' }}>{t('dashboard.progress')}</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-primary-light)' }}>{progress}%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(to right, #0d9488, #fbbf24)', borderRadius: 3 }} />
                    </div>

                    <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--color-text-dim)' }}>
                            <FaClock style={{ fontSize: 10 }} /> {course?.duration} {t('dashboard.hoursTotal')}
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary-light)' }}>{t('dashboard.resume')} <FaArrowRight style={{ fontSize: 9 }} /></span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

const SkeletonCourse = () => (
    <div className="card" style={{ overflow: 'hidden' }}>
        <div className="animate-skeleton" style={{ height: 160, background: 'var(--color-surface-light)' }} />
        <div style={{ padding: 20 }}>
            <div className="animate-skeleton" style={{ height: 18, width: '80%', marginBottom: 12, borderRadius: 8 }} />
            <div className="animate-skeleton" style={{ height: 6, width: '100%', marginBottom: 20, borderRadius: 3 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div className="animate-skeleton" style={{ height: 12, width: '30%', borderRadius: 6 }} />
                <div className="animate-skeleton" style={{ height: 12, width: '30%', borderRadius: 6 }} />
            </div>
        </div>
    </div>
);

const EmptyState = ({ text }) => {
    const { t } = useTranslation();
    return (
        <div className="card animate-scale-in" style={{ textAlign: 'center', padding: '80px 40px', background: 'rgba(30,42,66,0.2)' }}>
            <div className="icon-3d gradient-primary" style={{ width: 64, height: 64, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                <HiAcademicCap style={{ color: 'white', fontSize: 28 }} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>{t('dashboard.readyToStart')}</h3>
            <p style={{ fontSize: 14, color: 'var(--color-text-muted)', maxWidth: 300, margin: '0 auto 28px', lineHeight: 1.6 }}>{text}</p>
            <Link to="/courses" className="btn-primary" style={{ padding: '12px 28px', fontSize: 14 }}>
                {t('dashboard.exploreAll')} <FaArrowRight style={{ fontSize: 10 }} />
            </Link>
        </div>
    );
};

export default Dashboard;
