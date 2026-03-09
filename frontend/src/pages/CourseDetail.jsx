import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { FaStar, FaClock, FaUsers, FaGraduationCap, FaLock, FaPlayCircle, FaArrowLeft, FaCheckCircle, FaShoppingCart, FaList } from 'react-icons/fa';
import { HiShieldCheck } from 'react-icons/hi';
import api from '../services/api';
import FloatingShapes from '../components/FloatingShapes';
import Interactive3DModel from '../components/Interactive3DModel';
import useScrollReveal from '../hooks/useScrollReveal';

const CourseDetail = () => {
    const { id } = useParams();
    const { t, i18n } = useTranslation(); const lang = i18n.language;
    const { user } = useAuth(); const navigate = useNavigate();
    const [course, setCourse] = useState(null); const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [error, setError] = useState('');
    const ref = useScrollReveal([course]);

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await api.get(`/courses/${id}`);
                setCourse(data);

                if (user) {
                    try {
                        const { data: enrollments } = await api.get('/payments/enrollments');
                        setIsEnrolled(enrollments.some(e => (e.course._id || e.course) === id));
                    } catch {
                        // enrollment check failed, not critical
                        setIsEnrolled(false);
                    }
                }
            } catch {
                setCourse(null);
            }
            setLoading(false);
        };
        load();
    }, [id, user]);

    const handleEnroll = async (e) => {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (!user) return navigate('/login');
        if (isEnrolled) return navigate(`/player/${id}`);

        setEnrolling(true);
        setError('');
        try {
            if (course.price === 0) {
                const { data } = await api.post(`/payments/enroll-free/${id}`);
                if (data.status === 'completed') navigate(`/player/${id}`);
            } else {
                const { data } = await api.post(`/payments/checkout/${id}`);
                if (data.url) {
                    window.location.href = data.url;
                    return; // don't reset enrolling since we're leaving the page
                }
            }
        } catch (err) {
            console.error('Enrollment error:', err);
            const msg = err.response?.data?.error || err.response?.data?.message || t('common.error');
            setError(msg);
            setTimeout(() => setError(''), 5000);
        }
        setEnrolling(false);
    };

    if (loading) return (
        <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 40, height: 40, border: '3px solid var(--color-border)', borderTopColor: 'var(--color-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        </div>
    );

    if (!course) return (
        <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <p style={{ color: 'var(--color-text-muted)' }}>{t('courses.noCourses')}</p>
            <button onClick={() => navigate('/courses')} className="btn-primary" style={{ padding: '10px 24px' }}>{t('common.back')}</button>
        </div>
    );

    return (
        <main ref={ref} style={{ paddingBottom: 64, position: 'relative', overflow: 'hidden' }}>
            <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.25 }} />
            <FloatingShapes variant="page" />

            <div className="container-main" style={{ position: 'relative', zIndex: 1 }}>
                <Link to="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--color-text-muted)', fontSize: 13, fontWeight: 500, paddingTop: 32, textDecoration: 'none' }}>
                    <FaArrowLeft style={{ fontSize: 11 }} /> {t('common.back')}
                </Link>

                <Interactive3DModel rotationScale={0.5} depth={20}>
                    <div className="card-glass animate-tilt-in delay-1 animate-glow" style={{ marginTop: 24, overflow: 'hidden', borderRadius: 32 }}>
                        <div style={{ position: 'relative', height: 'clamp(220px, 30vw, 320px)', overflow: 'hidden' }}>
                            <img src={course.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.style.background = 'linear-gradient(135deg, #0d9488, #1e293b, #6366f1)'; }} />
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,10,20,0.9), transparent 70%)' }} />
                            <div style={{ position: 'absolute', bottom: 32, left: 40, right: 40 }}>
                                <span style={{ display: 'inline-flex', padding: '6px 16px', borderRadius: 12, fontSize: 12, fontWeight: 800, background: 'linear-gradient(135deg, #0d9488, #14b8a6)', color: 'white', marginBottom: 16, boxShadow: '0 4px 20px rgba(13,148,136,0.4)' }}>
                                    {t(`categories.${course.category}`)}
                                </span>
                                <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{course.title[lang] || course.title.en}</h1>
                            </div>
                        </div>
                    </div>
                </Interactive3DModel>

                <div className="animate-fade-in delay-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 14, marginTop: 20 }}>
                    {[
                        { icon: FaStar, label: `${course.rating?.toFixed(1) || '0.0'}/5`, sub: 'Rating', grad: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
                        { icon: FaClock, label: `${course.duration}h`, sub: t('courses.duration'), grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)' },
                        { icon: FaUsers, label: `${course.studentsCount}`, sub: t('courses.students'), grad: 'linear-gradient(135deg, #8b5cf6, #6366f1)' },
                        { icon: FaGraduationCap, label: t(`courses.${course.level}`), sub: t('courses.level'), grad: 'linear-gradient(135deg, #0d9488, #14b8a6)' },
                    ].map(({ icon: Icon, label, sub, grad }, i) => (
                        <div key={i} className="card-static" style={{ padding: '18px 14px', textAlign: 'center' }}>
                            <div className="icon-3d" style={{ width: 36, height: 36, borderRadius: 10, background: grad, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                                <Icon style={{ color: 'white', fontSize: 14 }} />
                            </div>
                            <p style={{ fontSize: 14, fontWeight: 700 }}>{label}</p>
                            <p style={{ fontSize: 11, color: 'var(--color-text-dim)' }}>{sub}</p>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: 24, marginTop: 24 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <div className="card-glass animate-fade-in delay-3" style={{ padding: 32, borderRadius: 24 }}>
                            <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
                                <FaGraduationCap style={{ color: 'var(--color-primary-light)' }} /> {t('common.description') || 'About this course'}
                            </h2>
                            <p style={{ fontSize: 15, color: 'var(--color-text-muted)', lineHeight: 1.8 }}>{course.description[lang] || course.description.en}</p>

                            <div style={{ marginTop: 32, paddingTop: 28, borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <div className="icon-3d gradient-accent" style={{ width: 44, height: 44, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, color: 'white', fontWeight: 900 }}>
                                        {course.instructor?.charAt(0)}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: 11, color: 'var(--color-text-dim)', fontWeight: 700, textTransform: 'uppercase' }}>{t('courseDetail.instructor')}</p>
                                        <p style={{ fontSize: 15, fontWeight: 700 }}>{course.instructor}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <HiShieldCheck style={{ color: '#10b981', fontSize: 20 }} />
                                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)' }}>{t('courseDetail.verifiedContent')}</span>
                                </div>
                            </div>
                        </div>

                        <div className="card-glass animate-fade-in delay-4" style={{ padding: 32, borderRadius: 24 }}>
                            <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
                                <FaList style={{ color: 'var(--color-primary-light)' }} /> {t('courses.curriculum')}
                            </h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {(course.curriculum || []).map((item, i) => (
                                    <div key={i} onClick={() => { if (isEnrolled || item.preview) navigate(`/player/${id}?lesson=${i}`) }}
                                        className="btn-secondary"
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', borderRadius: 16,
                                            justifyContent: 'flex-start', border: '1px solid rgba(255,255,255,0.03)',
                                            background: (isEnrolled || item.preview) ? 'rgba(30,42,66,0.2)' : 'rgba(15,23,42,0.4)',
                                            cursor: (isEnrolled || item.preview) ? 'pointer' : 'default',
                                            opacity: (isEnrolled || item.preview) ? 1 : 0.6
                                        }}>
                                        <div style={{ width: 32, height: 32, borderRadius: 10, background: (isEnrolled || item.preview) ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            {(isEnrolled || item.preview) ? <FaPlayCircle style={{ color: 'white', fontSize: 14 }} /> : <FaLock style={{ color: 'var(--color-text-dim)', fontSize: 12 }} />}
                                        </div>
                                        <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: 14, fontWeight: 600 }}>{item.title[lang] || item.title.en}</span>
                                            {item.preview && !isEnrolled && <span className="section-badge" style={{ fontSize: 10, background: 'rgba(13,148,136,0.1)', color: 'var(--color-primary-light)' }}>{t('courseDetail.preview')}</span>}
                                        </div>
                                        <span style={{ fontSize: 12, color: 'var(--color-text-dim)', fontWeight: 600 }}>{item.duration}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <Interactive3DModel rotationScale={2} depth={15}>
                            <div className="card-glass shadow-accent" style={{ padding: 32, borderRadius: 28, position: 'sticky', top: 100 }}>
                                <div style={{ textAlign: 'center', marginBottom: 28 }}>
                                    <p style={{ fontSize: 13, color: 'var(--color-text-dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>{t('courseDetail.investment')}</p>
                                    <h2 className="text-gradient" style={{ fontSize: 36, fontWeight: 900 }}>{course.price > 0 ? `${course.price} MAD` : t('courses.free')}</h2>
                                </div>

                                <button onClick={handleEnroll} disabled={enrolling} className="btn-primary" style={{ width: '100%', padding: '18px', fontSize: 16, borderRadius: 16, justifyContent: 'center', marginBottom: 16 }}>
                                    {isEnrolled ? <FaPlayCircle /> : course.price > 0 ? <FaShoppingCart /> : <FaGraduationCap />}
                                    <span style={{ marginLeft: 10 }}>{enrolling ? t('courseDetail.processing') : isEnrolled ? t('courseDetail.resumeLearning') : course.price > 0 ? t('courseDetail.enrollNow') : t('courseDetail.startFree')}</span>
                                </button>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                    {[
                                        { icon: FaClock, text: `${course.duration} ${t('courseDetail.ofContent')}` },
                                        { icon: FaUsers, text: `${course.studentsCount} ${t('courseDetail.studentsJoined')}` },
                                        { icon: HiShieldCheck, text: t('courseDetail.certOfCompletion') },
                                        { icon: FaPlayCircle, text: t('courseDetail.lifetimeAccess') },
                                    ].map((feat, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: 'var(--color-text-muted)' }}>
                                            <feat.icon style={{ color: 'var(--color-primary-light)', fontSize: 16 }} />
                                            <span>{feat.text}</span>
                                        </div>
                                    ))}
                                </div>

                                {error && (
                                    <div style={{ marginTop: 20, padding: '12px 16px', borderRadius: 12, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', fontSize: 12, fontWeight: 600 }}>
                                        {error}
                                    </div>
                                )}
                            </div>
                        </Interactive3DModel>

                        <div className="card-glass" style={{ padding: 24, borderRadius: 24, textAlign: 'center' }}>
                            <p style={{ fontSize: 13, color: 'var(--color-text-dim)', marginBottom: 12 }}>{t('courseDetail.needHelp')}</p>
                            <Link to="/contact" className="btn-secondary" style={{ width: '100%', justifyContent: 'center', padding: 12 }}>{t('courseDetail.contactUs')}</Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default CourseDetail;
