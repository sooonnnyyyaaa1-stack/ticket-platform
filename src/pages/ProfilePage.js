import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FaLock, FaTicketAlt, FaUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FcCalendar } from "react-icons/fc";
import { FaLocationDot } from "react-icons/fa6";
import { TiTick } from "react-icons/ti";

function ProfilePage({ user, cart, logout }) {
    const navigate = useNavigate();

    if (!user) {
        return (
            <div style={styles.page}>
                <Header user={null} cart={[]} />
                <div style={styles.notAuth}>
                    <h2 style={styles.notAuthTitle}>
                        <FaLock color="#FFEE00" /> Ви не авторизовані
                    </h2>
                    <p style={styles.notAuthText}>Увійдіть, щоб переглянути свій кошик</p>
                    <button onClick={() => navigate('/login')} style={styles.button}>
                        Увійти
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.page}>
            <Header user={user} cart={cart} />

            <div style={styles.container}>

                {/* Шапка профілю */}
                <div style={styles.profileHeader}>
                    <div style={styles.avatar}>
                        {user.name[0].toUpperCase()}
                    </div>
                    <div style={styles.profileInfo}>
                        <h1 style={styles.username}>
                            <FaUser color="#FFFFFF" /> {user.name}
                        </h1>
                        <p style={styles.email}>
                            <MdEmail color="#E94560" /> {user.email}
                        </p>
                    </div>

                    {/* Кнопка виходу */}
                    <button
                        onClick={() => { logout(); navigate('/'); }}
                        style={styles.logoutButton}
                    >
                        Вийти
                    </button>
                </div>

                {/* Список квитків */}
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>
                        <FaTicketAlt color="#E94560" /> Мої квитки
                        <span style={styles.count}>{cart.length}</span>
                    </h2>

                    {cart.length === 0 ? (
                        <div style={styles.empty}>
                            <p style={styles.emptyText}>У вас ще немає квитків</p>
                            <button onClick={() => navigate('/')} style={styles.button}>
                                Переглянути заходи
                            </button>
                        </div>
                    ) : (
                        <div style={styles.ticketList}>
                            {cart.map((event, index) => (
                                <div key={index} style={styles.ticket}>
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        style={styles.ticketImage}
                                    />
                                    <div style={styles.ticketInfo}>
                                        <span style={styles.ticketCategory}>{event.category}</span>
                                        <h3 style={styles.ticketTitle}>{event.title}</h3>
                                        <p style={styles.ticketDetail}>
                                            <FcCalendar /> {event.date} о {event.time}
                                        </p>
                                        <p style={styles.ticketDetail}>
                                            <FaLocationDot color="#FF1717" /> {event.location}
                                        </p>
                                    </div>
                                    <div style={styles.ticketPrice}>
                                        <p style={styles.price}>{event.price} грн</p>
                                        <div style={styles.badge}>
                                            <TiTick color="#00FF15" /> Оплачено
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Підсумок */}
                            <div style={styles.total}>
                                <span style={styles.totalLabel}>Всього витрачено:</span>
                                <span style={styles.totalPrice}>
                  {cart.reduce((sum, e) => sum + e.price, 0)} грн
                </span>
                            </div>
                        </div>
                    )}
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
        maxWidth: '900px',
        margin: '0 auto',
        padding: '40px 20px',
    },
    profileHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        backgroundColor: '#16213e',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '32px',
    },
    avatar: {
        width: '70px',
        height: '70px',
        borderRadius: '50%',
        backgroundColor: '#e94560',
        color: 'white',
        fontSize: '32px',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    profileInfo: {
        flex: 1,
    },
    username: {
        color: 'white',
        fontSize: '26px',
        margin: '0 0 8px 0',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    email: {
        color: '#a8a8b3',
        fontSize: '15px',
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
    },
    logoutButton: {
        padding: '10px 20px',
        backgroundColor: 'transparent',
        color: '#e94560',
        border: '2px solid #e94560',
        borderRadius: '8px',
        fontSize: '15px',
        fontWeight: '700',
        cursor: 'pointer',
        flexShrink: 0,
    },
    section: {
        backgroundColor: '#16213e',
        borderRadius: '16px',
        padding: '32px',
    },
    sectionTitle: {
        color: 'white',
        fontSize: '22px',
        margin: '0 0 24px 0',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    count: {
        backgroundColor: '#e94560',
        color: 'white',
        borderRadius: '20px',
        padding: '2px 12px',
        fontSize: '14px',
    },
    empty: {
        textAlign: 'center',
        padding: '40px 0',
    },
    emptyText: {
        color: '#a8a8b3',
        fontSize: '16px',
        marginBottom: '20px',
    },
    ticketList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    ticket: {
        display: 'flex',
        gap: '20px',
        backgroundColor: '#0f0e17',
        borderRadius: '12px',
        overflow: 'hidden',
        alignItems: 'center',
    },
    ticketImage: {
        width: '120px',
        height: '90px',
        objectFit: 'cover',
        flexShrink: 0,
    },
    ticketInfo: {
        flex: 1,
        padding: '16px 0',
    },
    ticketCategory: {
        backgroundColor: '#e94560',
        color: 'white',
        padding: '2px 10px',
        borderRadius: '20px',
        fontSize: '11px',
        fontWeight: 'bold',
    },
    ticketTitle: {
        color: 'white',
        fontSize: '17px',
        margin: '8px 0 6px 0',
    },
    ticketDetail: {
        color: '#a8a8b3',
        fontSize: '13px',
        margin: '2px 0',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
    },
    ticketPrice: {
        padding: '16px 20px',
        textAlign: 'center',
        flexShrink: 0,
    },
    price: {
        color: '#e94560',
        fontSize: '20px',
        fontWeight: 'bold',
        margin: '0 0 8px 0',
    },
    badge: {
        backgroundColor: 'rgba(46, 213, 115, 0.15)',
        color: '#2ed573',
        padding: '4px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        justifyContent: 'center',
    },
    total: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: '1px solid #2a2a4a',
        paddingTop: '20px',
        marginTop: '8px',
    },
    totalLabel: {
        color: '#a8a8b3',
        fontSize: '16px',
    },
    totalPrice: {
        color: '#e94560',
        fontSize: '24px',
        fontWeight: 'bold',
    },
    button: {
        padding: '12px 28px',
        backgroundColor: '#e94560',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '15px',
        fontWeight: 'bold',
        cursor: 'pointer',
    },
    notAuth: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        gap: '16px',
    },
    notAuthTitle: {
        color: 'white',
        fontSize: '26px',
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    notAuthText: {
        color: '#a8a8b3',
        fontSize: '16px',
        margin: 0,
    },
};

export default ProfilePage;