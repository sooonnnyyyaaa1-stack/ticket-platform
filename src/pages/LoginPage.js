import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FaTicketAlt } from "react-icons/fa";
import { PiSmileyMeltingFill } from "react-icons/pi";

function LoginPage({ setUser }) {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = () => {
        if (!email || !password) {
            setError('Будь ласка, заповніть всі поля');
            return;
        }

        if (password.length < 6) {
            setError('Пароль має бути не менше 6 символів');
            return;
        }

        const name = email.split('@')[0];
        setUser({ name, email });

        navigate('/');
    };

    return (
        <div style={styles.page}>
            <Header user={null} cart={[]} />

            <div style={styles.container}>
                <div style={styles.card}>
                    <h2 style={styles.title}><FaTicketAlt color="#16213EFF"  /> Вхід до акаунту</h2>
                    <p style={styles.subtitle}>Увійди, щоб купувати квитки</p>

                    {/* Повідомлення про помилку */}
                    {error && <div style={styles.error}>{error}</div>}

                    {/* Поле Email */}
                    <div style={styles.field}>
                        <label style={styles.label}>Email</label>
                        <input
                            type="email"
                            placeholder="your@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={styles.input}
                        />
                    </div>

                    {/* Поле Пароль */}
                    <div style={styles.field}>
                        <label style={styles.label}>Пароль</label>
                        <input
                            type="password"
                            placeholder="Введіть пароль"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={styles.input}
                        />
                    </div>

                    <button onClick={handleLogin} style={styles.button}>
                        Увійти
                    </button>

                    <p style={styles.hint}>
                        Немає акаунту? Введи будь-який email і пароль <PiSmileyMeltingFill color="#FFFB00" />

                    </p>
                </div>
            </div>
            <Footer />
        </div>
    );
}

const styles = {
    page: {
        backgroundColor: '#0f0e17',
        minHeight: '100vh',
        fontFamily: 'Arial, sans-serif',
    },
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px 20px',
    },
    card: {
        backgroundColor: '#16213e',
        borderRadius: '16px',
        padding: '40px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    },
    title: {
        color: 'white',
        fontSize: '26px',
        margin: '0 0 8px 0',
        textAlign: 'center',
    },
    subtitle: {
        color: '#a8a8b3',
        fontSize: '14px',
        textAlign: 'center',
        margin: '0 0 28px 0',
    },
    error: {
        backgroundColor: 'rgba(233, 69, 96, 0.2)',
        border: '1px solid #e94560',
        color: '#e94560',
        padding: '10px 16px',
        borderRadius: '8px',
        marginBottom: '16px',
        fontSize: '14px',
    },
    field: {
        marginBottom: '20px',
    },
    label: {
        display: 'block',
        color: '#a8a8b3',
        fontSize: '14px',
        marginBottom: '8px',
    },
    input: {
        width: '100%',
        padding: '12px 16px',
        backgroundColor: '#0f0e17',
        border: '1px solid #2a2a4a',
        borderRadius: '8px',
        color: 'white',
        fontSize: '15px',
        boxSizing: 'border-box',
        outline: 'none',
    },
    button: {
        width: '100%',
        padding: '14px',
        backgroundColor: '#e94560',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        marginTop: '8px',
    },
    hint: {
        color: '#a8a8b3',
        fontSize: '13px',
        textAlign: 'center',
        marginTop: '20px',
    },
};

export default LoginPage;