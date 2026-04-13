import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [name, setName] = useState('');
    const [profilePic, setProfilePic] = useState('');
    const [previewPic, setPreviewPic] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (!userInfo) {
            navigate('/login');
            return;
        }
        const parsed = JSON.parse(userInfo);
        setUser(parsed);
        setName(parsed.name || '');
        setProfilePic(parsed.profilePic || '');
        setPreviewPic(parsed.profilePic || '');
    }, [navigate]);

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            setError('Please select a valid image file.');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setError('Image must be under 5MB.');
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreviewPic(reader.result);
            setProfilePic(reader.result);
        };
        reader.readAsDataURL(file);
        setError('');
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!name.trim()) {
            setError('Name cannot be empty.');
            return;
        }
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            const { data } = await axios.put(
                'http://localhost:5000/api/profile',
                { name: name.trim(), profilePic },
                config
            );
            // Update localStorage
            const updatedUser = { ...user, name: data.name, profilePic: data.profilePic };
            localStorage.setItem('userInfo', JSON.stringify(updatedUser));
            setUser(updatedUser);
            setSuccess('Profile updated successfully! ✓');
        } catch (err) {
            console.error('Update error:', err);
            const serverMsg = err.response?.data?.message || err.message || 'Server connection failed';
            setError(`Failed to update profile: ${serverMsg}`);
        } finally {
            setLoading(false);
        }
    };

    const handleRemovePhoto = () => {
        setPreviewPic('');
        setProfilePic('');
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const initial = name ? name.charAt(0).toUpperCase() : '?';

    return (
        <div style={styles.page}>
            {/* Back button */}
            <button onClick={() => navigate('/')} style={styles.backBtn}>
                ← Back to Home
            </button>

            <div style={styles.card}>
                {/* Header */}
                <div style={styles.header}>
                    <h1 style={styles.title}>Edit Profile</h1>
                    <p style={styles.subtitle}>Update your name and profile photo</p>
                </div>

                {/* Avatar */}
                <div style={styles.avatarSection}>
                    <div style={styles.avatarWrapper}>
                        {previewPic ? (
                            <img src={previewPic} alt="Profile" style={styles.avatarImg} />
                        ) : (
                            <div style={styles.avatarInitial}>{initial}</div>
                        )}
                        {/* Camera overlay */}
                        <button
                            style={styles.cameraOverlay}
                            onClick={() => fileInputRef.current?.click()}
                            title="Change photo"
                        >
                            📷
                        </button>
                    </div>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handlePhotoChange}
                    />

                    <div style={styles.photoActions}>
                        <button
                            style={styles.uploadBtn}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            Upload from Gallery
                        </button>
                        {previewPic && (
                            <button style={styles.removeBtn} onClick={handleRemovePhoto}>
                                Remove Photo
                            </button>
                        )}
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSave} style={styles.form}>
                    {/* Name field */}
                    <div style={styles.field}>
                        <label style={styles.label}>Display Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={styles.input}
                            placeholder="Enter your name"
                            maxLength={50}
                        />
                    </div>

                    {/* Email (read-only) */}
                    <div style={styles.field}>
                        <label style={styles.label}>Email <span style={styles.badge}>Cannot be changed</span></label>
                        <input
                            type="email"
                            value={user?.email || ''}
                            style={{ ...styles.input, opacity: 0.5, cursor: 'not-allowed' }}
                            readOnly
                        />
                    </div>

                    {/* Feedback */}
                    {error && <p style={styles.errorMsg}>{error}</p>}
                    {success && <p style={styles.successMsg}>{success}</p>}

                    {/* Save button */}
                    <button type="submit" style={styles.saveBtn} disabled={loading}>
                        {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f14 0%, #1a1025 50%, #0f0f14 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1rem',
        fontFamily: "'Inter', sans-serif",
    },
    backBtn: {
        alignSelf: 'flex-start',
        background: 'transparent',
        border: '1px solid rgba(255,255,255,0.2)',
        color: '#E4E4E7',
        padding: '0.5rem 1.25rem',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '0.9rem',
        marginBottom: '2rem',
        transition: 'all 0.2s',
        marginLeft: '2rem',
    },
    card: {
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '24px',
        padding: '2.5rem',
        width: '100%',
        maxWidth: '480px',
        boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
    },
    header: {
        textAlign: 'center',
        marginBottom: '2rem',
    },
    title: {
        fontSize: '1.75rem',
        fontWeight: '800',
        background: 'linear-gradient(to right, #fff, #8B5CF6)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        margin: '0 0 0.4rem 0',
    },
    subtitle: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: '0.9rem',
        margin: 0,
    },
    avatarSection: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '2rem',
    },
    avatarWrapper: {
        position: 'relative',
        width: '100px',
        height: '100px',
    },
    avatarImg: {
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        objectFit: 'cover',
        border: '3px solid #8B5CF6',
        display: 'block',
    },
    avatarInitial: {
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2.5rem',
        fontWeight: '700',
        color: '#fff',
        border: '3px solid rgba(139,92,246,0.5)',
    },
    cameraOverlay: {
        position: 'absolute',
        bottom: '2px',
        right: '2px',
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        background: '#8B5CF6',
        border: '2px solid #0f0f14',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.85rem',
        lineHeight: 1,
        padding: 0,
    },
    photoActions: {
        display: 'flex',
        gap: '0.75rem',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    uploadBtn: {
        background: 'rgba(139,92,246,0.2)',
        border: '1px solid rgba(139,92,246,0.5)',
        color: '#A78BFA',
        padding: '0.5rem 1.25rem',
        borderRadius: '100px',
        cursor: 'pointer',
        fontSize: '0.85rem',
        fontWeight: '600',
        transition: 'all 0.2s',
    },
    removeBtn: {
        background: 'rgba(239,68,68,0.1)',
        border: '1px solid rgba(239,68,68,0.3)',
        color: '#F87171',
        padding: '0.5rem 1.25rem',
        borderRadius: '100px',
        cursor: 'pointer',
        fontSize: '0.85rem',
        fontWeight: '600',
        transition: 'all 0.2s',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
    },
    field: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    label: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: '0.85rem',
        fontWeight: '600',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
    },
    badge: {
        fontSize: '0.7rem',
        background: 'rgba(255,255,255,0.08)',
        color: 'rgba(255,255,255,0.4)',
        padding: '0.2rem 0.5rem',
        borderRadius: '4px',
        fontWeight: '400',
        textTransform: 'none',
        letterSpacing: 0,
    },
    input: {
        background: 'rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '12px',
        color: '#fff',
        padding: '0.875rem 1.25rem',
        fontSize: '1rem',
        outline: 'none',
        transition: 'border-color 0.2s',
        width: '100%',
        boxSizing: 'border-box',
    },
    errorMsg: {
        color: '#F87171',
        fontSize: '0.875rem',
        background: 'rgba(239,68,68,0.1)',
        border: '1px solid rgba(239,68,68,0.2)',
        borderRadius: '8px',
        padding: '0.75rem 1rem',
        margin: 0,
    },
    successMsg: {
        color: '#34D399',
        fontSize: '0.875rem',
        background: 'rgba(52,211,153,0.1)',
        border: '1px solid rgba(52,211,153,0.2)',
        borderRadius: '8px',
        padding: '0.75rem 1rem',
        margin: 0,
    },
    saveBtn: {
        background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
        color: '#fff',
        border: 'none',
        borderRadius: '12px',
        padding: '0.875rem',
        fontSize: '1rem',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'all 0.2s',
        marginTop: '0.5rem',
        boxShadow: '0 4px 15px rgba(139,92,246,0.4)',
    },
};

export default Profile;
