import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { FaHeart, FaRegHeart, FaStar, FaClock, FaUsers } from 'react-icons/fa';
import api from '../services/api';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Interactive3DModel from './Interactive3DModel';

const levelColors = {
    beginner: { bg: 'rgba(16, 185, 129, 0.12)', color: '#34d399' },
    intermediate: { bg: 'rgba(245, 158, 11, 0.12)', color: '#fbbf24' },
    advanced: { bg: 'rgba(244, 63, 94, 0.12)', color: '#fb7185' },
};

const CourseCard = ({ course, onFavoriteToggle }) => {
    const { t, i18n } = useTranslation();
    const { user, updateUser } = useAuth();
    const lang = i18n.language;
    const [loading, setLoading] = useState(false);

    const isFavorite = user?.favorites?.includes(course._id);

    const toggleFavorite = async (e) => {
        e.preventDefault(); e.stopPropagation();
        if (!user) return;
        setLoading(true);
        try {
            const { data } = await api.post(`/favorites/${course._id}`);
            updateUser({ ...user, favorites: data.favorites });
            if (onFavoriteToggle) onFavoriteToggle(course._id, data.isFavorite);
        } catch (err) { console.error(err); }
        setLoading(false);
    };

    const lvl = levelColors[course.level] || levelColors.beginner;

    return (
        <Interactive3DModel rotationScale={2} depth={15}>
            <Link to={`/courses/${course._id}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <div className="card-glass h-full flex flex-col relative" style={{ borderRadius: 24, overflow: 'hidden' }}>
                    {/* Image */}
                    <div style={{ position: 'relative', height: 180, overflow: 'hidden', background: 'var(--color-surface-light)' }}>
                        <motion.img
                            src={course.image}
                            alt={course.title[lang] || course.title.fr}
                            loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.style.background = 'linear-gradient(135deg, #0d9488, #1e293b, #6366f1)';
                            }}
                        />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,10,20,0.8), transparent)' }} />

                        {/* Category tag */}
                        <span style={{
                            position: 'absolute', top: 12, left: 12, padding: '4px 10px', borderRadius: 8,
                            fontSize: 10, fontWeight: 700, background: 'rgba(6,10,20,0.7)', backdropFilter: 'blur(8px)',
                            color: 'white', border: '1px solid rgba(255,255,255,0.1)'
                        }}>
                            {t(`categories.${course.category}`)}
                        </span>

                        {/* Favorite button */}
                        {user && (
                            <button onClick={toggleFavorite} disabled={loading} style={{
                                position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: 8,
                                background: 'rgba(6,10,20,0.6)', backdropFilter: 'blur(8px)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', transition: 'all 0.2s', zIndex: 10
                            }}
                                className="hover:scale-110 hover:bg-rose-500/20"
                            >
                                {isFavorite
                                    ? <FaHeart style={{ color: '#f43f5e', fontSize: 14 }} />
                                    : <FaRegHeart style={{ color: 'white', fontSize: 14 }} />
                                }
                            </button>
                        )}

                        {/* Price tag */}
                        <div
                            className="gradient-primary shadow-accent"
                            style={{
                                position: 'absolute', bottom: 12, right: 12, padding: '6px 14px', borderRadius: 10,
                                color: 'white', fontSize: 13, fontWeight: 900
                            }}
                        >
                            {course.price > 0 ? `${course.price} MAD` : t('courses.free')}
                        </div>
                    </div>

                    {/* Content */}
                    <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{
                            fontSize: 15, fontWeight: 800, color: 'white',
                            marginBottom: 8, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                        }}>
                            {course.title[lang] || course.title.fr}
                        </h3>
                        <p style={{
                            color: 'var(--color-text-dim)', fontSize: 13, marginBottom: 16, lineHeight: 1.6,
                            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1
                        }}>
                            {course.description[lang] || course.description.fr}
                        </p>

                        <div className="mt-auto">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                                <span style={{
                                    padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 700,
                                    background: lvl.bg, color: lvl.color, border: `1px solid ${lvl.color}30`
                                }}>
                                    {t(`courses.${course.level}`)}
                                </span>
                                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: 'var(--color-text-dim)' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700, color: '#fbbf24' }}>
                                        <FaStar style={{ fontSize: 12 }} /> {course.rating?.toFixed(1) || '0.0'}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
                                        <FaClock style={{ fontSize: 11 }} /> {course.duration}h
                                    </span>
                                </div>
                            </div>

                            <div style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.05)',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <div className="gradient-accent" style={{
                                        width: 28, height: 28, borderRadius: '50%', display: 'flex',
                                        alignItems: 'center', justifyContent: 'center', fontSize: 10, color: 'white', fontWeight: 900,
                                    }}>
                                        {course.instructor?.charAt(0)}
                                    </div>
                                    <span style={{ fontSize: 13, color: 'var(--color-text-muted)', fontWeight: 600 }}>{course.instructor}</span>
                                </div>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--color-text-dim)', fontWeight: 600 }}>
                                    <FaUsers style={{ fontSize: 12 }} /> {course.studentsCount}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </Interactive3DModel>
    );
};

export default CourseCard;
