import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MoodGrid from '../components/MoodGrid';
import WelcomePopup from '../components/WelcomePopup';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
    const [songs, setSongs] = useState([]);
    const [selectedMood, setSelectedMood] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [user, setUser] = useState(null);
    const [welcomePopup, setWelcomePopup] = useState({ show: false, isNew: false });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const loadUser = () => {
            const userInfo = localStorage.getItem('userInfo');
            if (userInfo) {
                setUser(JSON.parse(userInfo));
            }
        };
        loadUser();
        // Show welcome popup if navigated here from login/signup
        if (location.state?.showWelcome) {
            setWelcomePopup({ show: true, isNew: location.state.isNew || false });
            // Clear state so popup doesn't show again on refresh
            window.history.replaceState({}, document.title);
        }
        // Re-read user info when page regains focus (e.g. returning from profile edit)
        window.addEventListener('focus', loadUser);
        return () => window.removeEventListener('focus', loadUser);
    }, []);

    const handleMoodClick = async (mood) => {
        if (!user) {
            navigate('/login');
            return;
        }

        setSelectedMood(mood);
        setIsSearching(false);
        setSongs([]); // Clear old songs before fetching
        setLoading(true);
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get(`http://localhost:5000/api/music/${mood}`, config);
            setSongs(data);
        } catch (error) {
            console.error('Error fetching music:', error);
            if (error.response && error.response.status === 401) {
                localStorage.removeItem('userInfo');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }
        if (!searchQuery.trim()) return;

        setIsSearching(true);
        setSelectedMood(null); // Clear mood selection if any

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get(`http://localhost:5000/api/search?q=${searchQuery}`, config);
            setSongs(data);
        } catch (error) {
            console.error('Error searching music:', error);
            if (error.response && error.response.status === 401) {
                localStorage.removeItem('userInfo');
                navigate('/login');
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        setUser(null);
        setSelectedMood(null);
        setIsSearching(false);
        setSongs([]);
    };

    const handlePlay = async (song) => {
        if (!user) return;
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const payload = {
                songId: String(song.id),
                title: song.name,
                artist: song.artist,
                imageUrl: song.albumArt
            };
            axios.post('http://localhost:5000/api/history', payload, config).catch(err => console.error("History saving failed", err));
        } catch (error) {
            console.error('Error adding to history:', error);
        }
    };

    const resetView = () => {
        setSelectedMood(null);
        setIsSearching(false);
        setSearchQuery('');
        setSongs([]);
    };

    return (
        <div style={styles.appContainer}>
            {welcomePopup.show && user && (
                <WelcomePopup
                    name={user.name}
                    isNew={welcomePopup.isNew}
                    onClose={() => setWelcomePopup({ show: false, isNew: false })}
                />
            )}
            <Navbar user={user} onLogout={handleLogout} />

            <main style={styles.main}>
                <div style={styles.heroContent}>
                    <h1 className="animate-fade-in" style={styles.title}>
                        {selectedMood ? `Mood: ${selectedMood}` : isSearching ? `Search Results` : 'How are you feeling?'}
                    </h1>
                    {!selectedMood && !isSearching && (
                        <p className="animate-fade-in delay-100" style={styles.subtitle}>
                            Select a mood or search for your favorite songs to get a personalized playlist
                        </p>
                    )}
                </div>

                {!selectedMood && !isSearching && (
                    <form onSubmit={handleSearch} style={styles.searchForm}>
                        <input
                            type="text"
                            placeholder="Search songs, artists, or categories..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={styles.searchInput}
                        />
                        <button type="submit" style={styles.searchButton}>Search</button>
                    </form>
                )}

                {(!selectedMood && !isSearching) ? (
                    <MoodGrid onMoodClick={handleMoodClick} />
                ) : (
                    <div style={styles.songsContainer}>
                        <button onClick={resetView} style={styles.backButton}>← Back</button>
                        <div style={styles.songList}>
                            {loading && <p style={{ color: 'var(--text-secondary)' }}>Searching for the perfect mood... 🎵</p>}
                            {!loading && songs.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No songs found. Try another search!</p>}
                            {!loading && songs.map((song) => (
                                <div key={song.id} style={styles.songCard}>
                                    <img src={song.albumArt} alt={song.name} style={styles.albumArt} />
                                    <div style={styles.songInfo}>
                                        <h3 style={styles.songName}>{song.name}</h3>
                                        <p style={styles.artistName}>{song.artist}</p>

                                        {song.previewUrl ? (
                                            <div style={styles.playerWrapper}>
                                                <audio controls name="media" style={styles.audioPlayer} onPlay={() => handlePlay(song)}>
                                                    <source src={song.previewUrl} type="audio/mpeg" />
                                                </audio>
                                            </div>
                                        ) : (
                                            <p style={styles.noPreview}>Preview not available</p>
                                        )}

                                        <a href={song.externalUrl} target="_blank" rel="noopener noreferrer" style={styles.playLink}>
                                            Full Song on Spotify
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>

            {/* Footer Section: About Us & Support */}
            <footer style={styles.footer}>
                <div style={styles.footerContent}>
                    <div style={styles.aboutUs}>
                        <h3 style={styles.footerTitle}>About Moodify</h3>
                        <p style={styles.footerText}>
                            Moodify is your modern sanctuary designed to match music to your exact emotional state. We strongly believe that everyone deserves the perfect soundtrack to match their life's moments. We harness the power of AI to provide instant playlists based on what you are feeling right now.
                        </p>
                    </div>
                    <div style={styles.support}>
                        <h3 style={styles.footerTitle}>Support & Care</h3>
                        <p style={styles.footerText}>Need help or want to talk to us? Reach out anytime!</p>
                        <p style={styles.contactItem}>📞 8424924194</p>
                        <p style={styles.contactItem}>✉️ patelnamit25@gmail.com</p>
                    </div>
                </div>
                <div style={styles.footerBottom}>
                    <p>&copy; {new Date().getFullYear()} Moodify. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

const styles = {
    appContainer: {
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
    },
    main: {
        flex: '1',
        paddingTop: '120px',
        paddingBottom: '60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    heroContent: {
        textAlign: 'center',
        marginBottom: '2rem',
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
    searchForm: {
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '3rem',
        width: '100%',
        maxWidth: '600px',
        padding: '0 1rem',
    },
    searchInput: {
        flex: 1,
        padding: '1rem 1.5rem',
        borderRadius: '100px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        background: 'rgba(0, 0, 0, 0.2)',
        color: '#fff',
        fontSize: '1rem',
        outline: 'none',
        transition: 'border-color 0.2s',
    },
    searchButton: {
        padding: '1rem 2rem',
        borderRadius: '100px',
        backgroundColor: '#8B5CF6',
        color: '#fff',
        border: 'none',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'background-color 0.2s',
    },
    songsContainer: {
        width: '100%',
        maxWidth: '800px',
        padding: '0 1rem',
    },
    backButton: {
        background: 'transparent',
        border: '1px solid var(--text-secondary)',
        color: 'var(--text-secondary)',
        padding: '0.5rem 1rem',
        borderRadius: '8px',
        marginBottom: '2rem',
        cursor: 'pointer',
        transition: 'all 0.2s',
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
    },
    artistName: {
        fontSize: '0.875rem',
        color: 'var(--text-secondary)',
        marginBottom: '0.5rem',
    },
    playLink: {
        fontSize: '0.875rem',
        color: 'var(--primary)',
        textDecoration: 'none',
        fontWeight: '500',
        display: 'inline-block',
        marginTop: '0.5rem',
    },
    playerWrapper: {
        margin: '0.5rem 0',
    },
    audioPlayer: {
        width: '100%',
        height: '32px',
        borderRadius: '4px',
    },
    noPreview: {
        fontSize: '0.8rem',
        color: 'var(--text-secondary)',
        fontStyle: 'italic',
        margin: '0.5rem 0',
    },
    footer: {
        backgroundColor: 'rgba(15, 15, 20, 0.95)',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '3rem 2rem 1rem 2rem',
        marginTop: 'auto',
    },
    footerContent: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        paddingBottom: '2rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    },
    aboutUs: {
        flex: '1 1 400px',
    },
    support: {
        flex: '1 1 300px',
    },
    footerTitle: {
        fontSize: '1.25rem',
        fontWeight: '700',
        marginBottom: '1rem',
        color: '#E4E4E7',
    },
    footerText: {
        color: 'var(--text-secondary)',
        lineHeight: 1.6,
        marginBottom: '1rem',
        fontSize: '0.95rem',
    },
    contactItem: {
        color: '#fff',
        fontWeight: '500',
        marginBottom: '0.5rem',
        fontSize: '1rem',
    },
    footerBottom: {
        textAlign: 'center',
        paddingTop: '1.5rem',
        color: 'var(--text-secondary)',
        fontSize: '0.85rem',
    }
};

export default Home;
