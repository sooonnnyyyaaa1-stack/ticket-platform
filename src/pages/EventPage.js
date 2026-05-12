import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import events from '../data/events';
import { useState } from 'react';
import { FcCalendar } from "react-icons/fc";
import { IoLocationSharp, IoClose } from "react-icons/io5";
import { FaTheaterMasks, FaTicketAlt } from "react-icons/fa";
import {TiTick} from "react-icons/ti";

function EventPage({ user, addToCart }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const event = events.find(e => e.id === parseInt(id));
    const [bought, setBought] = useState(false);

    if (!event) {
        return (
            <div style={styles.page}>
                <Header user={user} cart={[]} />
                <div style={styles.notFound}>
                    <h2 style={{ color: 'white' }}><IoClose color="#FF0000" /> Захід не знайдено</h2>
                    <button onClick={() => navigate('/')} style={styles.button}>
                        На головну
                    </button>
                </div>
            </div>
        );
    }



    const handleBuy = () => {
        if (!user) {
            navigate('/login');
            return;
        }
        addToCart(event);
        setBought(true);

        // Через 2 секунди переходимо в профіль
        setTimeout(() => {
            navigate('/profile');
        }, 2000);
    };

    return (
        <div style={styles.page}>
            <Header user={user} cart={[]} />

            <div style={styles.container}>

                {/* Кнопка назад */}
                <button onClick={() => navigate('/')} style={styles.backButton}>
                    ← Назад
                </button>

                {/* Велика картинка */}
                <div style={styles.imageWrapper}>
                    <img src={event.image} alt={event.title} style={styles.image} />
                    <span style={styles.category}>{event.category}</span>
                </div>

                {/* Інформація про захід */}
                <div style={styles.content}>

                    <div style={styles.info}>
                        <h1 style={styles.title}>{event.title}</h1>
                        <p style={styles.description}>{event.description}</p>

                        <div style={styles.details}>
                            <div style={styles.detailItem}>
                                <span style={styles.detailIcon}><FcCalendar /></span>
                                <div>
                                    <p style={styles.detailLabel}>Дата та час</p>
                                    <p style={styles.detailValue}>{event.date} о {event.time}</p>
                                </div>
                            </div>

                            <div style={styles.detailItem}>
                                <span style={styles.detailIcon}><IoLocationSharp color="#E94560FF" /></span>
                                <div>
                                    <p style={styles.detailLabel}>Місце проведення</p>
                                    <p style={styles.detailValue}>{event.location}</p>
                                </div>
                            </div>

                            <div style={styles.detailItem}>
                                <span style={styles.detailIcon}><FaTheaterMasks color="#F1FF00" /></span>
                                <div>
                                    <p style={styles.detailLabel}>Категорія</p>
                                    <p style={styles.detailValue}>{event.category}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Блок з ціною і кнопкою */}
                    <div style={styles.buyBlock}>
                        <p style={styles.priceLabel}>Ціна квитка</p>
                        <p style={styles.price}>{event.price} грн</p>

                        {bought ? (
                            // Повідомлення після покупки
                            <div style={styles.successMessage}>
                                <TiTick color="#00FF15" /> Квиток додано до кошика!
                                <p style={styles.successHint}>Переходимо до кошика...</p>
                            </div>
                        ) : (
                            <button onClick={handleBuy} style={styles.button}>
                                <FaTicketAlt color="#16213EFF" /> Купити квиток
                            </button>
                        )}

                        {!user && !bought && (
                            <p style={styles.loginHint}>
                                * Для покупки потрібно увійти в акаунт
                            </p>
                        )}
                    </div>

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
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '30px 20px',
    },
    backButton: {
        backgroundColor: 'transparent',
        border: '1px solid #2a2a4a',
        color: '#a8a8b3',
        padding: '8px 16px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        marginBottom: '24px',
    },
    imageWrapper: {
        position: 'relative',
        borderRadius: '16px',
        overflow: 'hidden',
        marginBottom: '32px',
    },
    image: {
        width: '100%',
        height: '400px',
        objectFit: 'cover',
    },
    category: {
        position: 'absolute',
        top: '20px',
        left: '20px',
        backgroundColor: '#e94560',
        color: 'white',
        padding: '6px 14px',
        borderRadius: '20px',
        fontSize: '14px',
        fontWeight: 'bold',
    },
    content: {
        display: 'flex',
        gap: '40px',
        alignItems: 'flex-start',
    },
    info: {
        flex: 1,
    },
    title: {
        color: 'white',
        fontSize: '32px',
        margin: '0 0 16px 0',
    },
    description: {
        color: '#a8a8b3',
        fontSize: '16px',
        lineHeight: '1.7',
        margin: '0 0 32px 0',
    },
    details: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    detailItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    detailIcon: {
        fontSize: '28px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    detailLabel: {
        color: '#a8a8b3',
        fontSize: '13px',
        margin: '0 0 4px 0',
    },
    detailValue: {
        color: 'white',
        fontSize: '16px',
        fontWeight: 'bold',
        margin: 0,
    },
    buyBlock: {
        backgroundColor: '#16213e',
        borderRadius: '16px',
        padding: '32px',
        minWidth: '260px',
        textAlign: 'center',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
    },
    priceLabel: {
        color: '#a8a8b3',
        fontSize: '14px',
        margin: '0 0 8px 0',
    },
    price: {
        color: '#e94560',
        fontSize: '36px',
        fontWeight: 'bold',
        margin: '0 0 24px 0',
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
    },
    loginHint: {
        color: '#a8a8b3',
        fontSize: '12px',
        marginTop: '12px',
    },
    notFound: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        gap: '20px',
    },
    successMessage: {
        backgroundColor: 'rgba(46, 213, 115, 0.15)',
        border: '1px solid #2ed573',
        color: '#2ed573',
        padding: '16px',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    successHint: {
        color: '#a8a8b3',
        fontSize: '13px',
        marginTop: '8px',
        fontWeight: 'normal',
    },
};

export default EventPage;