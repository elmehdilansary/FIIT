import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const testimonials = [
    {
        id: 1,
        name: "Youssef El Amrani",
        role: "Web Developer at TechNova",
        image: "student_testimonial_1", // I'll handle the path in the component
        content: "TaalimPro completely changed my career path. The Web Development course gave me the practical skills I needed to land my first job in Casablanca.",
        rating: 5
    },
    {
        id: 2,
        name: "Salma Bennani",
        role: "Graphic Designer",
        image: "student_testimonial_2",
        content: "The quality of the instructors and the platform itself is world-class. Being able to learn in French and Arabic made complex concepts so much easier.",
        rating: 5
    },
    {
        id: 3,
        name: "Amine Kabbaj",
        role: "Marketing Specialist",
        image: "student_testimonial_3",
        content: "I started as a beginner and now I manage digital campaigns for top brands. TaalimPro is the best investment I've made in myself.",
        rating: 5
    }
];

// Helper to get image path based on ID (simulating the generated images)
const getImagePath = (id) => {
    const mapping = {
        student_testimonial_1: "/images/student1.png",
        student_testimonial_2: "/images/student2.png",
        student_testimonial_3: "/images/student3.png"
    };
    return mapping[id] || `https://ui-avatars.com/api/?name=${id}`;
};

const TestimonialCarousel = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const activeTestimonial = testimonials[index];

    return (
        <div style={{ position: 'relative', height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AnimatePresence mode="wait">
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 50, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -50, scale: 0.9 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        width: '100%', maxWidth: 800, padding: '40px',
                        background: 'rgba(255,255,255,0.02)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: 32,
                        border: '1px solid rgba(255,255,255,0.05)',
                        position: 'relative',
                        display: 'grid',
                        gridTemplateColumns: 'auto 1fr',
                        gap: 40,
                        alignItems: 'center',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
                    }}
                >
                    <div style={{ position: 'absolute', top: -30, left: 40, color: 'var(--color-primary)', opacity: 0.2, fontSize: 80 }}>
                        <FaQuoteLeft />
                    </div>

                    {/* Image with 3D glow */}
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            width: 140, height: 140, borderRadius: 28, overflow: 'hidden',
                            border: '4px solid var(--color-surface-light)',
                            boxShadow: '0 0 30px rgba(20,184,166,0.3)',
                            background: 'var(--color-surface)'
                        }}>
                            <img
                                src={getImagePath(activeTestimonial.image)}
                                alt={activeTestimonial.name}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${activeTestimonial.name}&background=random` }}
                            />
                        </div>
                    </div>

                    <div>
                        <div style={{ display: 'flex', gap: 4, color: '#fbbf24', marginBottom: 16 }}>
                            {[1, 2, 3, 4, 5].map(i => <FaStar key={i} style={{ fontSize: 14 }} />)}
                        </div>
                        <p style={{ fontSize: 18, lineHeight: 1.7, color: 'var(--color-text)', fontStyle: 'italic', marginBottom: 24 }}>
                            "{activeTestimonial.content}"
                        </p>
                        <div>
                            <h4 style={{ fontSize: 20, fontWeight: 800, color: 'var(--color-text)' }}>{activeTestimonial.name}</h4>
                            <p style={{ fontSize: 14, color: 'var(--color-primary-light)', marginTop: 4 }}>{activeTestimonial.role}</p>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Indicators */}
            <div style={{ position: 'absolute', bottom: 0, display: 'flex', gap: 10 }}>
                {testimonials.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndex(i)}
                        style={{
                            width: i === index ? 32 : 12, height: 12, borderRadius: 6,
                            background: i === index ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)',
                            border: 'none', cursor: 'pointer', transition: 'all 0.4s'
                        }}
                    />
                ))}
            </div>

            <style>{`
                @media (max-width: 640px) {
                    div[style*="gridTemplateColumns: auto 1fr"] {
                        grid-template-columns: 1fr !important;
                        text-align: center;
                    }
                    div[style*="gridTemplateColumns: auto 1fr"] > div {
                        justify-self: center;
                    }
                }
            `}</style>
        </div>
    );
};

export default TestimonialCarousel;
