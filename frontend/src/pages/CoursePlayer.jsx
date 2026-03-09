import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { FaPlay, FaLock, FaCheckCircle, FaChevronLeft, FaList, FaBookOpen, FaGraduationCap, FaClock } from 'react-icons/fa';
import { HiVideoCamera, HiChevronRight } from 'react-icons/hi';
import api from '../services/api';
import FloatingShapes from '../components/FloatingShapes';

const CoursePlayer = () => {
    const { id } = useParams();
    const { t, i18n } = useTranslation();
    const lang = i18n.language;
    const { user } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const initialLesson = parseInt(searchParams.get('lesson')) || 0;

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentLessonIndex, setCurrentLessonIndex] = useState(initialLesson);
    const [isEnrolled, setIsEnrolled] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                // Fetch course details first (public info)
                const { data: courseData } = await api.get(`/courses/${id}`);
                setCourse(courseData);

                let enrolledStatus = false;
                if (user) {
                    const { data: enrollments } = await api.get('/payments/enrollments');
                    enrolledStatus = enrollments.some(e => (e.course._id || e.course) === id);
                }
                setIsEnrolled(enrolledStatus);

                // Initial redirect logic:
                // If not enrolled and lesson is not a preview, and not logged in -> redirect to login
                // If not enrolled and lesson is not a preview, but logged in -> redirect to details
                const lessonToView = courseData?.curriculum?.[initialLesson];
                if (!enrolledStatus && !lessonToView?.preview) {
                    if (!user) return navigate('/login');
                    return navigate(`/courses/${id}`);
                }

                if (initialLesson >= (courseData?.curriculum?.length || 0)) {
                    setCurrentLessonIndex(0);
                }
            } catch (err) {
                console.error('Player error:', err);
                navigate('/courses');
            }
            setLoading(false);
        };
        load();
    }, [id, user, navigate, initialLesson]);

    const handleLessonChange = (idx) => {
        const lesson = course?.curriculum?.[idx];
        if (!isEnrolled && !lesson?.preview) {
            if (!user) return navigate('/login');
            // Show some message or just don't navigte
            return;
        }
        setCurrentLessonIndex(idx);
    };

    if (loading) return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#020617' }}>
            <div className="animate-spin" style={{ width: 48, height: 48, border: '4px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--color-primary)', borderRadius: '50%' }} />
        </div>
    );

    if (!course) return null;

    const lessons = course.curriculum || [];
    const currentLesson = lessons[currentLessonIndex];

    return (
        <div style={{ minHeight: '100vh', background: '#020617', color: 'white', position: 'relative' }}>
            <FloatingShapes variant="page" />

            <header style={{
                height: 64, background: 'rgba(15,23,42,0.92)', backdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                paddingInline: 'clamp(1rem, 5vw, 2rem)',
                position: 'sticky', top: 0, zIndex: 100
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <Link to={isEnrolled ? "/dashboard" : "/courses"} style={{
                        width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.05)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', transition: 'all 0.2s',
                    }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                        <FaChevronLeft style={{ fontSize: 12 }} />
                    </Link>
                    <div style={{ overflow: 'hidden' }}>
                        <h1 style={{ fontSize: 14, fontWeight: 700, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{course.title[lang] || course.title.en}</h1>
                        <p style={{ fontSize: 11, color: 'var(--color-text-dim)', fontWeight: 500 }}>
                            {t('player.lessonOf', { current: currentLessonIndex + 1, total: lessons.length })}
                        </p>
                    </div>
                </div>
                {!isEnrolled && (
                    <Link to={`/courses/${id}`} className="btn-primary" style={{ padding: '8px 16px', fontSize: 12 }}>
                        {t('courses.enroll')}
                    </Link>
                )}
                <div className="gradient-primary hide-mobile" style={{ padding: '8px 16px', borderRadius: 10, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <FaCheckCircle /> <span>{t('player.secure')}</span>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', height: 'calc(100vh - 64px)' }} className="player-layout">
                <div className="player-main" style={{ overflowY: 'auto', padding: '1.5rem', background: 'rgba(2,6,23,0.5)' }}>
                    <div className="animate-fade-in" style={{
                        aspectRatio: '16/9', background: '#000', borderRadius: 20, overflow: 'hidden',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)', position: 'relative'
                    }}>
                        {currentLesson?.video ? (
                            <iframe width="100%" height="100%" src={`${currentLesson.video}?autoplay=1&rel=0&modestbranding=1`} title={currentLesson.title[lang]} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                        ) : (
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
                                <HiVideoCamera style={{ fontSize: 64, color: 'rgba(255,255,255,0.1)' }} />
                                <p style={{ color: 'var(--color-text-dim)' }}>{t('player.videoSoon')}</p>
                            </div>
                        )}
                    </div>

                    {!isEnrolled && !currentLesson?.preview && (
                        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
                            <FaLock size={48} color="var(--color-primary-light)" style={{ marginBottom: 20 }} />
                            <h3 style={{ fontSize: 24, fontWeight: 800, textAlign: 'center' }}>{t('player.lockedTitle')}</h3>
                            <p style={{ color: 'var(--color-text-dim)', textAlign: 'center', maxWidth: 400, margin: '10px 0 24px' }}>
                                {t('player.lockedDesc')}
                            </p>
                            <Link to={`/courses/${id}`} className="btn-primary" style={{ padding: '14px 32px' }}>
                                {t('courses.enroll')}
                            </Link>
                        </div>
                    )}

                    <div className="animate-fade-in delay-1" style={{ marginTop: 32, paddingInline: 'clamp(0px, 2vw, 12px)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                            <div className="icon-3d gradient-accent" style={{ width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <FaBookOpen style={{ color: 'white', fontSize: 18 }} />
                            </div>
                            <h2 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', fontWeight: 800 }}>{currentLesson?.title[lang] || currentLesson?.title.en}</h2>
                            {currentLesson?.preview && !isEnrolled && <span style={{ fontSize: 10, background: 'rgba(13,148,136,0.1)', color: 'var(--color-primary-light)', padding: '4px 12px', borderRadius: 8, fontWeight: 700 }}>{t('player.freePreview')}</span>}
                        </div>

                        <div style={{
                            fontSize: 16, lineHeight: 1.8, color: 'rgba(255,255,255,0.7)',
                            background: 'rgba(255,255,255,0.03)', padding: 'clamp(1rem, 5vw, 2rem)', borderRadius: 20,
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            {currentLesson?.content ? (
                                <div dangerouslySetInnerHTML={{ __html: currentLesson.content }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} />
                            ) : (
                                t('player.noTextContent')
                            )}

                            <div style={{ marginTop: 40, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                                <button onClick={() => handleLessonChange(Math.max(0, currentLessonIndex - 1))} disabled={currentLessonIndex === 0}
                                    style={{
                                        padding: '12px 24px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)',
                                        background: 'transparent', color: 'white', fontWeight: 600, cursor: 'pointer',
                                        opacity: currentLessonIndex === 0 ? 0.3 : 1, transition: 'all 0.2s', flex: 1
                                    }}>
                                    {t('player.prev')}
                                </button>
                                <button onClick={() => handleLessonChange(Math.min(lessons.length - 1, currentLessonIndex + 1))} disabled={currentLessonIndex === lessons.length - 1}
                                    className="btn-primary" style={{ padding: '12px 32px', fontSize: 15, flex: 1 }}>
                                    {t('player.next')} <HiChevronRight />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="player-sidebar" style={{ background: 'rgba(15,23,42,0.4)', borderLeft: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <FaList style={{ color: 'var(--color-primary-light)', fontSize: 13 }} />
                            <h3 style={{ fontSize: 15, fontWeight: 700 }}>{t('player.content')}</h3>
                        </div>
                        <div style={{ height: 6, width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: 3, marginTop: 16, overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${Math.round(((currentLessonIndex + 1) / lessons.length) * 100)}%`, background: 'var(--color-primary)', borderRadius: 3 }} />
                        </div>
                        <p style={{ fontSize: 11, color: 'var(--color-text-dim)', marginTop: 8 }}>{Math.round(((currentLessonIndex + 1) / lessons.length) * 100)}% {t('player.completed')}</p>
                    </div>

                    <div style={{ overflowY: 'auto', flex: 1, padding: 12 }}>
                        {lessons.map((lesson, idx) => {
                            const available = isEnrolled || lesson.preview;
                            return (
                                <button key={idx} onClick={() => handleLessonChange(idx)}
                                    style={{
                                        width: '100%', textAlign: 'left', border: '1px solid transparent', padding: '14px 16px', borderRadius: 14, marginBottom: 8,
                                        cursor: available ? 'pointer' : 'default', display: 'flex', gap: 12, transition: 'all 0.2s',
                                        background: idx === currentLessonIndex ? 'rgba(13,148,136,0.1)' : 'transparent',
                                        borderColor: idx === currentLessonIndex ? 'rgba(13,148,136,0.3)' : 'transparent',
                                        opacity: available ? 1 : 0.5
                                    }}>
                                    <div style={{
                                        width: 30, height: 30, borderRadius: 8, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700,
                                        background: (available && idx < currentLessonIndex) ? 'rgba(52,211,153,0.1)' : idx === currentLessonIndex ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
                                    }}>
                                        {idx < currentLessonIndex && available ? <FaCheckCircle style={{ color: '#34d399' }} /> : idx === currentLessonIndex ? <FaPlay style={{ fontSize: 9 }} /> : !available ? <FaLock size={10} /> : (idx + 1)}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontSize: 13, fontWeight: 600, color: idx === currentLessonIndex ? 'white' : 'rgba(255,255,255,0.6)', marginBottom: 2 }}>{lesson.title[lang] || lesson.title.en}</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>
                                            <FaClock size={9} /> {lesson.duration}
                                            {lesson.preview && !isEnrolled && <span style={{ color: 'var(--color-primary-light)', fontWeight: 700 }}>{t('player.free')}</span>}
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <div style={{ padding: 20, background: 'rgba(15,23,42,0.6)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                        {!isEnrolled ? (
                            <Link to={`/courses/${id}`} className="btn-primary" style={{ width: '100%', padding: '12px' }}>
                                {t('player.unlockCourse')}
                            </Link>
                        ) : (
                            <div style={{ padding: 16, textAlign: 'center', background: 'rgba(13,148,136,0.05)', border: '1px solid rgba(13,148,136,0.1)', borderRadius: 12 }}>
                                <FaGraduationCap style={{ color: 'var(--color-primary-light)', fontSize: 24, marginBottom: 8 }} />
                                <p style={{ fontSize: 13, fontWeight: 700 }}>{t('player.finalProject')}</p>
                                <p style={{ fontSize: 10, color: 'var(--color-text-dim)' }}>{t('player.earnCert')}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 1024px) {
                    .player-layout { grid-template-columns: 1fr !important; height: auto !important; }
                    .player-sidebar { border-left: none !important; border-top: 1px solid rgba(255,255,255,0.05) !important; height: 500px !important; }
                    .player-main { height: auto !important; }
                    .hide-mobile { display: none !important; }
                }
            `}</style>
        </div>
    );
};

export default CoursePlayer;
