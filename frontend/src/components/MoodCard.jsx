import React, { useState } from 'react';

const MoodCard = ({ mood, icon, color, delay, onClick }) => {
    const [isHovered, setIsHovered] = useState(false);

    const cardStyle = {
        ...styles.card,
        animationDelay: delay,
        borderColor: isHovered ? color : 'var(--glass-border)',
        transform: isHovered ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
        boxShadow: isHovered ? `0 20px 40px -10px ${color}30` : 'none',
    };

    const bgGlowStyle = {
        ...styles.bgGlow,
        backgroundColor: color,
        opacity: isHovered ? 0.15 : 0.05,
        transform: isHovered ? 'scale(1.5)' : 'scale(1)',
    };

    return (
        <div
            style={cardStyle}
            className="animate-fade-in"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onClick}
        >
            <div style={bgGlowStyle} />
            <div style={styles.content}>
                <span style={{ fontSize: '3.5rem', marginBottom: '1rem', display: 'block' }}>{icon}</span>
                <h3 style={styles.title}>{mood}</h3>
            </div>
        </div>
    );
};

const styles = {
    card: {
        position: 'relative',
        height: '280px',
        backgroundColor: 'var(--glass-bg)',
        borderRadius: '24px',
        border: '1px solid var(--glass-border)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 0, // for animation
    },
    bgGlow: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: '120%',
        height: '120%',
        borderRadius: '50%',
        filter: 'blur(60px)',
        transform: 'translate(-50%, -50%)',
        transition: 'all 0.6s ease',
        zIndex: 0,
    },
    content: {
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
    },
    title: {
        fontSize: '1.75rem',
        fontWeight: '700',
        color: '#fff',
        letterSpacing: '-0.02em',
    }
};

export default MoodCard;
