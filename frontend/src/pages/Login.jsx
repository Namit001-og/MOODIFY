import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/', { state: { showWelcome: true, isNew: false } });
        } catch (error) {
            console.error('Login Error:', error);
            const message = error.response && error.response.data.message
                ? error.response.data.message
                : 'Invalid email or password. Please try again.';
            alert(message);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Welcome Back</h2>
                <form onSubmit={handleLogin} style={styles.form}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={styles.input}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={styles.input}
                        required
                    />
                    <button type="submit" style={styles.button}>Login</button>
                </form>
                <p style={styles.text}>
                    New here? <Link to="/signup" style={styles.link}>Sign up</Link>
                </p>
                <div style={styles.adminLinkContainer}>
                    <p style={styles.text}>Admin portal? <Link to="/admin/login" style={styles.adminLink}>Go to Admin</Link></p>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-dark)',
    },
    card: {
        background: 'var(--bg-card)',
        padding: '3rem',
        borderRadius: '24px',
        border: '1px solid var(--glass-border)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center',
        backdropFilter: 'blur(20px)',
    },
    title: {
        fontSize: '2rem',
        marginBottom: '2rem',
        fontWeight: '700',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    input: {
        padding: '1rem',
        borderRadius: '12px',
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid var(--glass-border)',
        color: '#fff',
        fontSize: '1rem',
        outline: 'none',
    },
    button: {
        padding: '1rem',
        borderRadius: '12px',
        background: 'var(--primary)',
        color: '#fff',
        border: 'none',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        marginTop: '1rem',
    },
    text: {
        marginTop: '1.5rem',
        color: 'var(--text-secondary)',
    },
    link: {
        color: 'var(--mood-happy)',
        textDecoration: 'none',
    },
    adminLinkContainer: {
        marginTop: '1.5rem',
        paddingTop: '1.5rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    },
    adminLink: {
        color: '#ff4b2b',
        textDecoration: 'none',
        fontWeight: '600',
    }
};

export default Login;
