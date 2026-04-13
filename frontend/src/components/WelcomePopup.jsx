import React, { useEffect, useState } from 'react';

const WelcomePopup = ({ name, onClose, isNew }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Small delay so the animation feels intentional
        const showTimer = setTimeout(() => setVisible(true), 100);
        return () => clearTimeout(showTimer);
    }, []);

    const handleClose = () => {
        setVisible(false);
        setTimeout(onClose, 400); // Wait for fade-out animation
    };

    return (
        <div style={{ ...styles.overlay, opacity: visible ? 1 : 0 }} onClick={handleClose}>
            <div
                style={{
                    ...styles.popup,
                    transform: visible ? 'translateY(0) scale(1)' : 'translateY(-30px) scale(0.95)',
                    opacity: visible ? 1 : 0,
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Glow orb behind avatar */}
                <div style={styles.glowOrb} />

                {/* Avatar */}
                <div style={styles.avatarRing}>
                    <div style={styles.avatar}>
                        {name ? name.charAt(0).toUpperCase() : '✨'}
                    </div>
                </div>

                {/* Emoji burst */}
                <div style={styles.emojiBurst}>🎵</div>

                <p style={styles.greeting}>{isNew ? '🎉 Welcome to Moodify!' : '👋 Welcome back!'}</p>
                <h2 style={styles.name}>{name}</h2>
                <p style={styles.subtext}>
                    {isNew
                        ? 'Your mood, your music. Let\'s get started!'
                        : 'Great to see you again. What\'s your mood today?'}
                </p>

                <button style={styles.closeBtn} onClick={handleClose}>
                    Let's Go →
                </button>
            </div>

            <style>{`
                @keyframes emojiFloat {
                    0%   { transform: translateY(0) scale(1); opacity: 1; }
                    100% { transform: translateY(-24px) scale(1.3); opacity: 0; }
                }
                @keyframes avatarPulse {
                    0%, 100% { box-shadow: 0 0 0 0 rgba(139, 92, 246, 0.5); }
                    50%       { box-shadow: 0 0 0 12px rgba(139, 92, 246, 0); }
                }
            `}</style>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(10, 10, 18, 0.75)',
        backdropFilter: 'blur(8px)',
        transition: 'opacity 0.4s ease',
        padding: '1rem',
    },
    popup: {
        position: 'relative',
        background: 'linear-gradient(145deg, rgba(30, 27, 45, 0.98), rgba(20, 18, 35, 0.98))',
        border: '1px solid rgba(139, 92, 246, 0.3)',
        borderRadius: '28px',
        padding: '3rem 2.5rem 2rem',
        maxWidth: '380px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(139,92,246,0.15), inset 0 1px 0 rgba(255,255,255,0.07)',
        transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease',
        overflow: 'hidden',
    },
    glowOrb: {
        position: 'absolute',
        top: '-60px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.25), transparent 70%)',
        filter: 'blur(30px)',
        pointerEvents: 'none',
    },
    avatarRing: {
        display: 'inline-flex',
        padding: '4px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
        marginBottom: '1.25rem',
        animation: 'avatarPulse 2s infinite',
    },
    avatar: {
        width: '72px',
        height: '72px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #6D28D9, #8B5CF6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2rem',
        fontWeight: '800',
        color: '#fff',
        border: '3px solid rgba(15, 15, 20, 0.8)',
    },
    emojiBurst: {
        position: 'absolute',
        top: '80px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: '1.5rem',
        animation: 'emojiFloat 1.5s ease-out forwards',
        pointerEvents: 'none',
    },
    greeting: {
        fontSize: '0.95rem',
        color: '#A78BFA',
        fontWeight: '600',
        letterSpacing: '0.03em',
        marginBottom: '0.4rem',
        textTransform: 'uppercase',
    },
    name: {
        fontSize: '2rem',
        fontWeight: '800',
        color: '#fff',
        marginBottom: '0.75rem',
        background: 'linear-gradient(to right, #fff, #C4B5FD)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        lineHeight: 1.2,
    },
    subtext: {
        fontSize: '0.95rem',
        color: '#A1A1AA',
        lineHeight: 1.6,
        marginBottom: '1.75rem',
    },
    closeBtn: {
        background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
        color: '#fff',
        border: 'none',
        padding: '0.85rem 2.5rem',
        borderRadius: '100px',
        fontSize: '1rem',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        boxShadow: '0 4px 20px rgba(139, 92, 246, 0.4)',
        letterSpacing: '0.02em',
    },
};

export default WelcomePopup;
