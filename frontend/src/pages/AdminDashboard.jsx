import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ users: 0, songs: 0, logins: 0 });
    const [activity, setActivity] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (!userInfo || !userInfo.isAdmin) {
            navigate('/admin/login');
            return;
        }

        const fetchStats = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };
                const { data } = await axios.get('http://localhost:5000/api/admin/activity', config);
                setStats(data.stats);
                setActivity(data.activity);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching admin activity:', error);
                setLoading(false);
            }
        };

        fetchStats();

        // Auto-refresh every 30 seconds
        const interval = setInterval(fetchStats, 30000);
        return () => clearInterval(interval);
    }, [navigate]);

    const formatTime = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor((now - date) / 1000);
        
        if (diffInSeconds < 60) return 'Just now';
        
        const diffInMinutes = Math.floor(diffInSeconds / 60);
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
        
        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `${diffInHours}h ago`;
        
        const diffInDays = Math.floor(diffInHours / 24);
        return `${diffInDays}d ago`;
    };

    if (loading) return <div style={styles.loading}>Loading Dashboard...</div>;

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <div>
                    <h1 style={styles.title}>Admin Dashboard</h1>
                    <div style={styles.liveIndicator}>
                        <span style={styles.pulseDot}></span>
                        Live Updates (Auto-refreshes every 30s)
                    </div>
                </div>
                <button onClick={() => navigate('/')} style={styles.homeBtn}>Back to Store</button>
            </header>

            <div style={styles.statsGrid}>
                <div style={styles.statCard}>
                    <span style={styles.statIcon}>👥</span>
                    <div style={styles.statInfo}>
                        <h3 style={styles.statValue}>{stats.users}</h3>
                        <p style={styles.statLabel}>Total Users</p>
                    </div>
                </div>
                <div style={styles.statCard}>
                    <span style={styles.statIcon}>🎵</span>
                    <div style={styles.statInfo}>
                        <h3 style={styles.statValue}>{stats.songs}</h3>
                        <p style={styles.statLabel}>Total Songs</p>
                    </div>
                </div>
                <div style={styles.statCard}>
                    <span style={styles.statIcon}>🗝️</span>
                    <div style={styles.statInfo}>
                        <h3 style={styles.statValue}>{stats.logins}</h3>
                        <p style={styles.statLabel}>Total Logins</p>
                    </div>
                </div>
            </div>

            <section style={styles.section}>
                <h2 style={styles.sectionTitle}>Recent Activity</h2>
                <div style={styles.tableCard}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>User</th>
                                <th style={styles.th}>Action</th>
                                <th style={styles.th}>Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {activity.map((item, index) => (
                                <tr key={index}>
                                    <td style={styles.td}>
                                        <div style={styles.userCell}>
                                            <span style={styles.userName}>{item.userName || item.user}</span>
                                            <span style={styles.userEmail}>{item.user}</span>
                                        </div>
                                    </td>
                                    <td style={styles.td}>
                                        <span style={{
                                            ...styles.actionTag,
                                            background: item.type === 'new_user' ? 'rgba(75, 255, 120, 0.1)' : 'rgba(75, 120, 255, 0.1)',
                                            color: item.type === 'new_user' ? '#4bff78' : '#4b78ff'
                                        }}>
                                            {item.action}
                                        </span>
                                    </td>
                                    <td style={styles.td}>{formatTime(item.time)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

const styles = {
    container: {
        padding: '2rem',
        minHeight: '100vh',
        background: '#0f0f14',
        color: '#fff',
        fontFamily: 'Inter, sans-serif',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '3rem',
    },
    title: {
        fontSize: '2.5rem',
        fontWeight: '800',
        background: 'linear-gradient(to right, #ff4b2b, #ff416c)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
    },
    homeBtn: {
        padding: '0.75rem 1.5rem',
        borderRadius: '12px',
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        color: '#fff',
        cursor: 'pointer',
        fontSize: '1rem',
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '2rem',
        marginBottom: '4rem',
    },
    statCard: {
        background: 'rgba(30, 30, 45, 0.6)',
        padding: '2rem',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
    },
    statIcon: {
        fontSize: '2.5rem',
        background: 'rgba(255, 75, 43, 0.1)',
        padding: '1rem',
        borderRadius: '16px',
    },
    statValue: {
        fontSize: '2rem',
        fontWeight: '700',
        margin: 0,
    },
    statLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        margin: 0,
        fontSize: '0.9rem',
    },
    sectionTitle: {
        fontSize: '1.5rem',
        marginBottom: '1.5rem',
        fontWeight: '600',
    },
    tableCard: {
        background: 'rgba(30, 30, 45, 0.4)',
        borderRadius: '20px',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.05)',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
    },
    th: {
        padding: '1.25rem 1.5rem',
        background: 'rgba(255, 255, 255, 0.02)',
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: '0.85rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
    },
    td: {
        padding: '1.25rem 1.5rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        fontSize: '0.95rem',
    },
    userCell: {
        display: 'flex',
        flexDirection: 'column',
    },
    userName: {
        fontWeight: '600',
    },
    userEmail: {
        fontSize: '0.8rem',
        color: 'rgba(255, 255, 255, 0.4)',
    },
    actionTag: {
        padding: '0.25rem 0.75rem',
        borderRadius: '100px',
        fontSize: '0.8rem',
        fontWeight: '600',
    },
    liveIndicator: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem',
        color: 'rgba(255, 255, 255, 0.4)',
        fontSize: '0.85rem',
        marginTop: '-1rem',
        marginBottom: '1rem',
    },
    pulseDot: {
        width: '8px',
        height: '8px',
        backgroundColor: '#4bff78',
        borderRadius: '50%',
        boxShadow: '0 0 0 0 rgba(75, 255, 120, 0.7)',
        animation: 'pulse 2s infinite',
    },
    loading: {
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0f0f14',
        color: '#fff',
        fontSize: '1.5rem',
    }
};

export default AdminDashboard;
