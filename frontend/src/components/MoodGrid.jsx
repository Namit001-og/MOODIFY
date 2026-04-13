import React from 'react';
import MoodCard from './MoodCard';

const MoodGrid = ({ onMoodClick }) => {
    const moods = [
        { id: 1, label: 'Happy', icon: '😊', color: 'var(--mood-happy)' },
        { id: 2, label: 'Sad', icon: '😔', color: 'var(--mood-sad)' },
        { id: 3, label: 'Energetic', icon: '⚡', color: 'var(--mood-energetic)' },
        { id: 4, label: 'Romantic', icon: '❤️', color: 'var(--mood-romantic)' },
    ];

    return (
        <div style={styles.gridContainer}>
            {moods.map((mood, index) => (
                <MoodCard
                    key={mood.id}
                    mood={mood.label}
                    icon={mood.icon}
                    color={mood.color}
                    delay={`${index * 0.1}s`}
                    onClick={() => onMoodClick(mood.label)}
                />
            ))}
        </div>
    );
};

const styles = {
    gridContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '2rem',
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem',
    }
};

export default MoodGrid;
