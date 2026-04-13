import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleEditProfile = () => {
        setDropdownOpen(false);
        navigate('/profile');
    };

    const handleLogout = () => {
        setDropdownOpen(false);
        onLogout();
    };

    const initial = user?.name ? user.name.charAt(0).toUpperCase() : '?';

    return (
        <nav style={styles.nav}>
            {/* Logo — React Router Link guarantees SPA navigation, no reload */}
            <Link to="/" style={styles.logoContainer}>
                <span style={styles.logoIcon}>🎵</span>
                <span style={styles.logoText}>Moodify</span>
            </Link>

            <div style={styles.rightSection}>
                {user ? (
                    <div style={styles.profileSection}>
                        <Link to="/history" style={styles.historyBtn}>History</Link>

                        {/* Clickable profile pill with dropdown */}
                        <div ref={dropdownRef} style={styles.dropdownWrapper}>
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                style={styles.profilePill}
                                aria-label="Profile menu"
                            >
                                <div style={styles.avatar}>
                                    {user.profilePic ? (
                                        <img
                                            src={user.profilePic}
                                            alt="Profile"
                                            style={styles.avatarImg}
                                        />
                                    ) : (
                                        initial
                                    )}
                                </div>
                                <span style={styles.username}>Welcome, {user.name}</span>
                                <span style={styles.chevron}>{dropdownOpen ? '▲' : '▼'}</span>
                            </button>

                            {dropdownOpen && (
                                <div style={styles.dropdown}>
                                    <button
                                        onClick={handleEditProfile}
                                        style={styles.dropdownItem}
                                    >
                                        ✏️ Edit Profile
                                    </button>
                                    {user.isAdmin && (
                                        <button
                                            onClick={() => { setDropdownOpen(false); navigate('/admin/dashboard'); }}
                                            style={{ ...styles.dropdownItem, color: '#ff4b2b' }}
                                        >
                                            🛡️ Admin Dashboard
                                        </button>
                                    )}
                                    <div style={styles.dropdownDivider} />
                                    <button
                                        onClick={handleLogout}
                                        style={{ ...styles.dropdownItem, color: '#F87171' }}
                                    >
                                        🚪 Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div style={styles.authButtons}>
                        <Link to="/login" style={styles.loginBtn}>Login</Link>
                        <Link to="/signup" style={styles.signupBtn}>Sign Up</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.5rem 2rem',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backdropFilter: 'blur(12px)',
        backgroundColor: 'rgba(15, 15, 20, 0.6)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    },
    logoContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        textDecoration: 'none',
        cursor: 'pointer',
    },
    logoIcon: {
        fontSize: '1.5rem',
    },
    logoText: {
        fontSize: '1.25rem',
        fontWeight: '700',
        color: '#fff',
        letterSpacing: '-0.02em',
    },
    rightSection: {
        display: 'flex',
        alignItems: 'center',
    },
    profileSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
    },
    dropdownWrapper: {
        position: 'relative',
    },
    profilePill: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.4rem 0.75rem 0.4rem 0.4rem',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '100px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        background: 'transparent',
    },
    avatar: {
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        backgroundColor: '#8B5CF6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '600',
        fontSize: '0.875rem',
        overflow: 'hidden',
        flexShrink: 0,
    },
    avatarImg: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: '50%',
    },
    username: {
        fontSize: '0.9rem',
        fontWeight: '500',
        color: '#E4E4E7',
    },
    chevron: {
        fontSize: '0.6rem',
        color: 'rgba(255,255,255,0.5)',
        marginLeft: '0.25rem',
    },
    dropdown: {
        position: 'absolute',
        top: 'calc(100% + 10px)',
        right: 0,
        background: 'rgba(20, 20, 30, 0.95)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: '14px',
        padding: '0.5rem',
        minWidth: '180px',
        boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
        zIndex: 200,
        animation: 'fadeIn 0.15s ease',
    },
    dropdownItem: {
        display: 'block',
        width: '100%',
        padding: '0.65rem 1rem',
        background: 'transparent',
        border: 'none',
        color: '#E4E4E7',
        fontSize: '0.9rem',
        fontWeight: '500',
        cursor: 'pointer',
        borderRadius: '8px',
        textAlign: 'left',
        transition: 'background 0.15s',
    },
    dropdownDivider: {
        height: '1px',
        background: 'rgba(255,255,255,0.08)',
        margin: '0.25rem 0',
    },
    authButtons: {
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
    },
    loginBtn: {
        color: '#E4E4E7',
        textDecoration: 'none',
        fontWeight: '500',
        fontSize: '0.9rem',
        padding: '0.5rem 1rem',
        transition: 'color 0.2s',
    },
    signupBtn: {
        backgroundColor: '#8B5CF6',
        color: '#fff',
        textDecoration: 'none',
        fontWeight: '600',
        fontSize: '0.9rem',
        padding: '0.6rem 1.25rem',
        borderRadius: '100px',
        transition: 'transform 0.2s, background-color 0.2s',
    },
    historyBtn: {
        color: '#E4E4E7',
        textDecoration: 'none',
        fontWeight: '500',
        fontSize: '0.9rem',
        padding: '0.5rem 1rem',
        border: '1px solid rgba(255,255,255,0.2)',
        borderRadius: '8px',
        transition: 'all 0.2s',
        marginRight: '0.5rem',
    },
};

export default Navbar;
