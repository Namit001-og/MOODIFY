import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const History = () => {
    const [history, setHistory] = useState([]);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            setUser(JSON.parse(userInfo));
        } else {
            navigate('/login');
        }
    }, [navigate]);

    useEffect(() => {
        if (user) {
            fetchHistory();
        }
    }, [user]);

    const fetchHistory = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/history', config);
            setHistory(data);
        } catch (error) {
            console.error('Error fetching history:', error);
            if (error.response && error.response.status === 401) {
                localStorage.removeItem('userInfo');
                navigate('/login');
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        setUser(null);
        navigate('/');
    };

    return (
        <div style={styles.appContainer}>
            <Navbar user={user} onLogout={handleLogout} />

            <main style={styles.main}>
                {/* Back to Homepage button */}
                <button onClick={() => navigate('/')} style={styles.homeBtn}>
                    🏠 Back to Homepage
                </button>

                <div style={styles.heroContent}>
                    <h1 className="animate-fade-in" style={styles.title}>
                        Your Listening History
                    </h1>
                    <p className="animate-fade-in delay-100" style={styles.subtitle}>
                        Recently played songs
                    </p>
                </div>

                <div style={styles.songsContainer}>
                    {history.length === 0 ? (
                        <p style={styles.noHistory}>No history found. Go play some music!</p>
                    ) : (
                        <div style={styles.songList}>
                            {history.map((song, index) => (
                                <div key={index} style={styles.songCard}>
                                    {song.imageUrl && <img src={song.imageUrl} alt={song.title} style={styles.albumArt} />}
                                    <div style={styles.songInfo}>
                                        <h3 style={styles.songName}>{song.title}</h3>
                                        {song.artist && <p style={styles.artistName}>{song.artist}</p>}
                                        <p style={styles.playedAt}>Played on: {new Date(song.playedAt).toLocaleString()}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

const styles = {
    appContainer: {
        minHeight: '100vh',
        position: 'relative',
    },
    homeBtn: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
        color: '#fff',
        border: 'none',
        borderRadius: '100px',
        padding: '0.75rem 1.75rem',
        fontSize: '0.95rem',
        fontWeight: '600',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(139,92,246,0.4)',
        transition: 'transform 0.15s, box-shadow 0.15s',
        marginBottom: '2rem',
    },
    main: {
        paddingTop: '120px',
        paddingBottom: '60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        minHeight: '100vh',
    },
    heroContent: {
        textAlign: 'center',
        marginBottom: '3rem',
        padding: '0 1rem',
    },
    title: {
        fontSize: '3.5rem',
        fontWeight: '800',
        background: 'linear-gradient(to right, #fff, #94a3b8)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '1rem',
        lineHeight: 1.1,
    },
    subtitle: {
        fontSize: '1.25rem',
        color: 'var(--text-secondary)',
        maxWidth: '500px',
        margin: '0 auto',
    },
    songsContainer: {
        width: '100%',
        maxWidth: '800px',
        padding: '0 1rem',
    },
    songList: {
        display: 'grid',
        gap: '1rem',
    },
    songCard: {
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.05)',
        padding: '1rem',
        borderRadius: '16px',
        border: '1px solid var(--glass-border)',
        transition: 'transform 0.2s',
    },
    albumArt: {
        width: '60px',
        height: '60px',
        borderRadius: '8px',
        marginRight: '1rem',
    },
    songInfo: {
        flex: 1,
    },
    songName: {
        fontSize: '1rem',
        fontWeight: '600',
        marginBottom: '0.25rem',
        color: '#fff',
    },
    artistName: {
        fontSize: '0.875rem',
        color: 'var(--text-secondary)',
        marginBottom: '0.25rem',
    },
    playedAt: {
        fontSize: '0.75rem',
        color: 'var(--text-secondary)',
        opacity: 0.7,
    },
    noHistory: {
        textAlign: 'center',
        color: 'var(--text-secondary)',
        fontSize: '1.2rem',
        marginTop: '2rem',
    }
};

export default History;
