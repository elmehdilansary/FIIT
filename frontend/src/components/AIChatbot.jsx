import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaRobot, FaTimes, FaPaperPlane, FaUser } from 'react-icons/fa';

const AIChatbot = () => {
    const { t, i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: t('chatbot.welcome'), sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const replyTimeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
        };
    }, []);

    useEffect(() => {
        // Keep the single initial welcome message synced with language switches.
        setMessages((prev) => {
            if (prev.length === 1 && prev[0].id === 1) {
                return [{ id: 1, text: t('chatbot.welcome'), sender: 'ai' }];
            }
            return prev;
        });
    }, [i18n.language, t]);

    const knowledgeBase = useMemo(() => [
        {
            keys: ['hello', 'hi', 'hey', 'bonjour', 'salam', 'salut', 'مرحبا', 'اهلا', 'السلام'],
            responseKey: 'greeting'
        },
        {
            keys: ['help', 'who are you', 'what can you do', 'aide', 'qui es tu', 'من انت', 'شنو تقدر تدير'],
            responseKey: 'help'
        },
        {
            keys: ['course', 'learn', 'study', 'education', 'cours', 'formation', 'دورة', 'تعلم', 'قراية'],
            responseKey: 'courses'
        },
        {
            keys: ['price', 'cost', 'pay', 'expensive', 'free', 'money', 'prix', 'coût', 'flous', 'ثمن', 'سعر'],
            responseKey: 'pricing'
        },
        {
            keys: ['certificate', 'certif', 'diploma', 'certificat', 'شهادة'],
            responseKey: 'certificates'
        },
        {
            keys: ['center', 'physical', 'location', 'where', 'casablanca', 'rabat', 'marrakech', 'centre', 'مركز', 'فين'],
            responseKey: 'centers'
        },
        {
            keys: ['login', 'account', 'register', 'signup', 'connexion', 'inscription', 'compte', 'حساب', 'تسجيل'],
            responseKey: 'account'
        },
        {
            keys: ['thanks', 'thank you', 'merci', 'shokran', 'شكرا'],
            responseKey: 'thanks'
        }
    ], []);

    const quickSuggestions = useMemo(() => ([
        { key: 'courses', prompt: 'courses', label: t('chatbot.quickCourses') },
        { key: 'certificate', prompt: 'certificate', label: t('chatbot.quickCertificates') },
        { key: 'center', prompt: 'center', label: t('chatbot.quickCenters') }
    ]), [t]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen, isTyping]);

    const handleSend = (event) => {
        event.preventDefault();
        const userText = input.trim();
        if (!userText) return;

        const userMsg = { id: Date.now(), text: userText, sender: 'user' };
        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
        replyTimeoutRef.current = setTimeout(() => {
            const lowInput = userText.toLowerCase();
            const match = knowledgeBase.find((item) => item.keys.some((key) => lowInput.includes(key)));

            let response = '';
            if (match) {
                response = t(`chatbot.responses.${match.responseKey}`);
            } else if (lowInput.length < 10) {
                response = t('chatbot.responses.short');
            } else {
                response = t('chatbot.responses.fallback');
            }

            setMessages((prev) => [...prev, { id: Date.now() + 1, text: response, sender: 'ai' }]);
            setIsTyping(false);
        }, 900);
    };

    return (
        <div style={{ position: 'fixed', bottom: 'clamp(12px, 3vw, 30px)', right: 'clamp(12px, 3vw, 30px)', zIndex: 1000, maxWidth: 'calc(100vw - 24px)' }}>
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="gradient-primary shadow-accent"
                style={{
                    width: 64, height: 64, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: 'none', cursor: 'pointer', color: 'white',
                    position: 'relative'
                }}
            >
                {isOpen ? <FaTimes style={{ fontSize: 24 }} /> : <FaRobot style={{ fontSize: 30 }} />}
                {!isOpen && (
                    <span style={{
                        position: 'absolute', top: -4, right: -4, width: 14, height: 14,
                        background: '#10b981', borderRadius: '50%', border: '3px solid var(--color-dark)',
                        boxShadow: '0 0 10px rgba(16,185,129,0.5)'
                    }} />
                )}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.8, transformOrigin: 'bottom right' }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.8 }}
                        className="card-glass"
                        style={{
                            position: 'absolute', bottom: 84, right: 0,
                            width: 'min(380px, calc(100vw - 24px))',
                            height: 'min(550px, calc(100vh - 120px))',
                            borderRadius: 28,
                            display: 'flex', flexDirection: 'column',
                            overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)',
                            background: 'rgba(15, 23, 42, 0.98)', backdropFilter: 'blur(30px)',
                            boxShadow: '0 30px 60px rgba(0,0,0,0.6)'
                        }}
                    >
                        <div className="gradient-primary" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: 14 }}>
                            <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <FaRobot style={{ fontSize: 22, color: 'white' }} />
                            </div>
                            <div>
                                <h4 style={{ color: 'white', margin: 0, fontSize: 17, fontWeight: 800 }}>{t('chatbot.title')}</h4>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }} />
                                    <p style={{ color: 'rgba(255,255,255,0.8)', margin: 0, fontSize: 12, fontWeight: 500 }}>{t('chatbot.status')}</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: 20 }}>
                            {messages.map((msg) => (
                                <div key={msg.id} style={{
                                    alignSelf: msg.sender === 'ai' ? 'flex-start' : 'flex-end',
                                    maxWidth: '90%', display: 'flex', gap: 10,
                                    flexDirection: msg.sender === 'ai' ? 'row' : 'row-reverse'
                                }}>
                                    <div style={{
                                        width: 34, height: 34, borderRadius: '50%',
                                        background: msg.sender === 'ai' ? 'var(--color-primary-light)' : 'rgba(255,255,255,0.1)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                        boxShadow: msg.sender === 'ai' ? '0 4px 12px rgba(13,148,136,0.3)' : 'none'
                                    }}>
                                        {msg.sender === 'ai' ? <FaRobot style={{ color: 'var(--color-dark)', fontSize: 16 }} /> : <FaUser style={{ color: 'white', fontSize: 14 }} />}
                                    </div>
                                    <div style={{
                                        background: msg.sender === 'ai' ? 'rgba(255,255,255,0.08)' : 'var(--color-primary-light)',
                                        color: msg.sender === 'ai' ? 'white' : 'var(--color-dark)',
                                        padding: '12px 16px', borderRadius: 20, borderTopLeftRadius: msg.sender === 'ai' ? 4 : 20,
                                        borderTopRightRadius: msg.sender === 'user' ? 4 : 20,
                                        fontSize: 14, lineHeight: 1.6, fontWeight: 500,
                                        boxShadow: msg.sender === 'user' ? '0 6px 15px rgba(13,148,136,0.25)' : 'none',
                                        border: msg.sender === 'ai' ? '1px solid rgba(255,255,255,0.05)' : 'none'
                                    }}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div style={{ alignSelf: 'flex-start', display: 'flex', gap: 10 }}>
                                    <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <FaRobot style={{ color: 'var(--color-dark)', fontSize: 16 }} />
                                    </div>
                                    <div style={{ background: 'rgba(255,255,255,0.08)', padding: '12px 18px', borderRadius: 20, display: 'flex', gap: 6 }}>
                                        <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} style={{ width: 5, height: 5, background: 'white', borderRadius: '50%' }} />
                                        <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} style={{ width: 5, height: 5, background: 'white', borderRadius: '50%' }} />
                                        <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} style={{ width: 5, height: 5, background: 'white', borderRadius: '50%' }} />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        <div style={{ padding: '0 18px 12px', display: 'flex', gap: 8, overflowX: 'auto', whiteSpace: 'nowrap' }} className="no-scrollbar">
                            {quickSuggestions.map((item) => (
                                <button
                                    key={item.key}
                                    onClick={() => setInput(item.prompt)}
                                    style={{
                                        padding: '6px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid rgba(255,255,255,0.1)', color: 'var(--color-text-muted)',
                                        fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
                                        flexShrink: 0
                                    }}
                                    className="hover:bg-white/10 hover:text-white"
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        <div style={{ padding: '18px 18px 18px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                            <form onSubmit={handleSend} style={{ display: 'flex', gap: 12 }}>
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(event) => setInput(event.target.value)}
                                    placeholder={t('chatbot.placeholder')}
                                    style={{
                                        flex: 1, height: 46, borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)',
                                        background: 'rgba(255,255,255,0.03)', color: 'white',
                                        padding: '0 14px', fontSize: 14, outline: 'none', transition: 'all 0.2s'
                                    }}
                                    onFocus={(event) => event.target.style.borderColor = 'var(--color-primary-light)'}
                                    onBlur={(event) => event.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                                />
                                <button
                                    type="submit"
                                    className="gradient-primary"
                                    style={{
                                        width: 46, height: 46, borderRadius: 14, border: 'none',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        cursor: 'pointer', color: 'white', flexShrink: 0
                                    }}
                                >
                                    <FaPaperPlane style={{ fontSize: 16 }} />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <style>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                @media (max-width: 640px) {
                    .chatbot-button {
                        width: 56px;
                        height: 56px;
                    }
                }
            `}</style>
        </div>
    );
};

export default AIChatbot;
