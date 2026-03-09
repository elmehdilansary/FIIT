import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaGraduationCap } from 'react-icons/fa';
import api from '../services/api';
import FloatingShapes from '../components/FloatingShapes';
import useScrollReveal from '../hooks/useScrollReveal';
import Interactive3DModel from '../components/Interactive3DModel';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const Centers = () => {
    const { t } = useTranslation();
    const [centers, setCenters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);
    const ref = useScrollReveal([centers]);

    useEffect(() => {
        api.get('/centers').then(({ data }) => setCenters(data)).catch(() => { }).finally(() => setLoading(false));
    }, []);

    return (
        <main ref={ref} style={{ paddingBottom: 56, position: 'relative', overflow: 'hidden' }}>
            <div className="bg-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.3 }} />
            <FloatingShapes variant="page" />

            <div className="container-main" style={{ position: 'relative', zIndex: 1 }}>
                <div className="animate-fade-in" style={{ textAlign: 'center', paddingTop: 48, marginBottom: 32 }}>
                    <div className="section-badge" style={{ margin: '0 auto 18px' }}>📍 {t('centers.badge')}</div>
                    <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', fontWeight: 900 }}>{t('centers.title')}</h1>
                    <p style={{ fontSize: 15, color: 'var(--color-text-muted)', marginTop: 10 }}>{t('centers.subtitle')}</p>
                </div>

                {/* Map */}
                <Interactive3DModel rotationScale={0.5} depth={10}>
                    <div className="card-glass animate-fade-in delay-1" style={{ overflow: 'hidden', marginBottom: 32, borderRadius: 24 }}>
                        <div style={{ height: 400 }}>
                            <MapContainer center={[31.7917, -7.0926]} zoom={6} style={{ height: '100%', width: '100%' }} scrollWheelZoom={true}>
                                <TileLayer attribution='&copy; OSM' url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                                {centers.map((c) => (
                                    <Marker key={c._id} position={[c.lat, c.lng]} eventHandlers={{ click: () => setSelected(c._id) }}>
                                        <Popup><div style={{ padding: 4 }}><strong style={{ fontSize: 13 }}>{c.name}</strong><p style={{ fontSize: 11, color: '#666', marginTop: 2 }}>{c.address}</p></div></Popup>
                                    </Marker>
                                ))}
                            </MapContainer>
                        </div>
                    </div>
                </Interactive3DModel>

                {loading ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 18 }}>
                        {[1, 2, 3].map(i => (
                            <div key={i} className="card" style={{ overflow: 'hidden' }}>
                                <div className="animate-skeleton" style={{ height: 140, background: 'linear-gradient(135deg, var(--color-surface-light), var(--color-surface))' }} />
                                <div style={{ padding: 20 }}>
                                    <div className="animate-skeleton" style={{ height: 16, background: 'var(--color-surface-light)', borderRadius: 8, width: '70%', marginBottom: 12 }} />
                                    <div className="animate-skeleton" style={{ height: 12, background: 'var(--color-surface-light)', borderRadius: 8, width: '90%' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 18 }}>
                        {centers.map((c, i) => (
                            <Interactive3DModel key={c._id} rotationScale={2} depth={15}>
                                <div className="card-glass reveal-pop" data-delay={i * 0.08}
                                    style={{ overflow: 'hidden', cursor: 'pointer', height: '100%', borderRadius: 24, borderColor: selected === c._id ? 'var(--color-primary-light)' : undefined }}
                                    onClick={() => setSelected(c._id === selected ? null : c._id)}>
                                    <div style={{ position: 'relative', height: 140, overflow: 'hidden' }}>
                                        <img src={c.image} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)' }}
                                            loading="lazy" />
                                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,10,20,0.7), transparent 60%)' }} />
                                        <span style={{
                                            position: 'absolute', bottom: 12, left: 14, padding: '5px 14px', borderRadius: 10, fontSize: 11, fontWeight: 700,
                                            background: 'linear-gradient(135deg, #0d9488, #14b8a6)', color: 'white', boxShadow: '0 4px 12px rgba(13,148,136,0.3)'
                                        }}>📍 {c.city}</span>
                                    </div>
                                    <div style={{ padding: 20 }}>
                                        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>{c.name}</h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                            <InfoRow icon={FaMapMarkerAlt} text={c.address} />
                                            {c.phone && <InfoRow icon={FaPhone} text={c.phone} />}
                                            {c.email && <InfoRow icon={FaEnvelope} text={c.email} />}
                                        </div>
                                        {c.courses?.length > 0 && (
                                            <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--color-text-dim)' }}>
                                                <FaGraduationCap style={{ color: 'var(--color-primary-light)', fontSize: 12 }} /> {c.courses.length} {t('centers.courses')}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Interactive3DModel>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};

const InfoRow = ({ icon: Icon, text }) => (
    <p style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--color-text-muted)' }}>
        <Icon style={{ color: 'var(--color-primary-light)', fontSize: 12, flexShrink: 0 }} /> {text}
    </p>
);

export default Centers;
