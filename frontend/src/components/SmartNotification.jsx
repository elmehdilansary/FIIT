import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const notifications = [
    { id: 1, text: "Youssef from Casablanca just enrolled in Web Development", time: "2 min ago" },
    { id: 2, text: "Sarah from Rabat earned her Python Certificate", time: "10 min ago" },
    { id: 3, text: "Amine from Marrakesh joined the Design Mastery pack", time: "15 min ago" },
    { id: 4, text: "New Course: AI Engineering just went live!", time: "Just now" }
];

const SmartNotification = () => {
    const [visible, setVisible] = useState(false);
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            if (!visible) {
                setCurrent((prev) => (prev + 1) % notifications.length);
                setVisible(true);
                setTimeout(() => setVisible(false), 5000);
            }
        }, 15000);

        return () => clearInterval(interval);
    }, [visible]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ x: -50, y: 20, opacity: 0, scale: 0.8 }}
                    animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    exit={{ x: -100, opacity: 0, scale: 0.5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{
                        position: 'fixed', bottom: 30, left: 30, zIndex: 100,
                        background: 'rgba(15, 23, 42, 0.8)',
                        backdropFilter: 'blur(12px)',
                        padding: '12px 20px',
                        borderRadius: 16,
                        border: '1px solid rgba(255,255,255,0.1)',
                        display: 'flex', alignItems: 'center', gap: 14,
                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                        maxWidth: 320,
                        pointerEvents: 'none'
                    }}
                >
                    <div style={{
                        width: 36, height: 36, borderRadius: 10,
                        background: 'linear-gradient(135deg, #0d9488, #14b8a6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', flexShrink: 0
                    }}>
                        <FaGraduationCap />
                    </div>
                    <div>
                        <p style={{ fontSize: 13, color: 'white', lineHeight: 1.4, fontWeight: 500 }}>
                            {notifications[current].text}
                        </p>
                        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>
                            {notifications[current].time}
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SmartNotification;
