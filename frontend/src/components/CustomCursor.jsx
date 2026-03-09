import { useEffect, useState } from 'react';

const hoverSelector = 'a, button, .card, [role="button"], [data-cursor-hover="true"], select, input, textarea';

const isFinePointerDevice = () => {
    if (typeof window === 'undefined') return false;
    return (
        window.innerWidth >= 1024 &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches
    );
};

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [hidden, setHidden] = useState(true);
    const [clicked, setClicked] = useState(false);
    const [linkHovered, setLinkHovered] = useState(false);
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const updateEnabled = () => setEnabled(isFinePointerDevice());
        updateEnabled();
        window.addEventListener('resize', updateEnabled);
        return () => window.removeEventListener('resize', updateEnabled);
    }, []);

    useEffect(() => {
        if (!enabled) return undefined;

        let rafId = null;
        const onPointerMove = (event) => {
            const { clientX, clientY } = event;
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                setPosition({ x: clientX, y: clientY });
                setHidden(false);
            });
        };

        const onPointerDown = () => setClicked(true);
        const onPointerUp = () => setClicked(false);
        const onPointerOver = (event) => setLinkHovered(Boolean(event.target.closest(hoverSelector)));
        const onPointerOut = (event) => {
            if (event.target.closest(hoverSelector)) setLinkHovered(false);
        };
        const onWindowBlur = () => setHidden(true);
        const onMouseLeaveDocument = () => setHidden(true);

        document.addEventListener('pointermove', onPointerMove, { passive: true });
        document.addEventListener('pointerdown', onPointerDown, { passive: true });
        document.addEventListener('pointerup', onPointerUp, { passive: true });
        document.addEventListener('pointerover', onPointerOver, { passive: true });
        document.addEventListener('pointerout', onPointerOut, { passive: true });
        document.addEventListener('mouseleave', onMouseLeaveDocument);
        window.addEventListener('blur', onWindowBlur);

        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            document.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerdown', onPointerDown);
            document.removeEventListener('pointerup', onPointerUp);
            document.removeEventListener('pointerover', onPointerOver);
            document.removeEventListener('pointerout', onPointerOut);
            document.removeEventListener('mouseleave', onMouseLeaveDocument);
            window.removeEventListener('blur', onWindowBlur);
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: linkHovered ? 48 : 28,
            height: linkHovered ? 48 : 28,
            background: linkHovered ? 'rgba(13, 148, 136, 0.15)' : 'none',
            border: `1.5px solid ${linkHovered ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.4)'}`,
            borderRadius: '50%',
            pointerEvents: 'none',
            zIndex: 9999,
            transform: `translate3d(${position.x - (linkHovered ? 24 : 14)}px, ${position.y - (linkHovered ? 24 : 14)}px, 0) scale(${clicked ? 0.9 : 1})`,
            transition: 'width 0.25s ease-out, height 0.25s ease-out, background 0.2s ease, border 0.3s ease, transform 0.1s ease-out',
            opacity: hidden ? 0 : 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: linkHovered ? 'blur(2px)' : 'none',
        }}>
            <div style={{
                width: 4,
                height: 4,
                background: 'var(--color-primary)',
                borderRadius: '50%',
                opacity: linkHovered ? 1 : 0.6,
                transition: 'opacity 0.2s'
            }} />
        </div>
    );
};

export default CustomCursor;
