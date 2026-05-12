import Header from '../components/Header';
import EventCard from '../components/EventCard';
import Footer from '../components/Footer';
import events from '../data/events';
import { FaMasksTheater } from "react-icons/fa6";
import { BsFire } from "react-icons/bs";

function HomePage({ user, cart }) {
    return (
        <div style={styles.page}>
            <Header user={user} cart={cart} />

            {/* Банер */}
            <div style={styles.banner}>
                <h1 style={styles.bannerTitle}>
                    <FaMasksTheater size={48} color="#E94560FF" /> Знайди свій захід!
                </h1>
                <p style={styles.bannerSubtitle}>
                    Концерти, кіно, виставки — все в одному місці
                </p>
                <div style={styles.bannerBadge}>
                    <BsFire size={20} color="#FF871C"/> Гарячі квитки цього тижня</div>
            </div>

            {/* Сітка карток */}
            <div style={styles.container}>
                <h2 style={styles.sectionTitle}>Всі заходи</h2>
                <div style={styles.grid}>
                    {events.map(event => (
                        <EventCard key={event.id} event={event} />
                    ))}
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
    banner: {
        background: 'linear-gradient(135deg, #1a1a2e, #e94560)',
        padding: '80px 40px',
        textAlign: 'center',
        color: 'white',
    },
    bannerTitle: {
        fontSize: '52px',
        margin: '0 0 16px 0',
        fontWeight: '800',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        fontFamily: '"Nunito", sans-serif',
        letterSpacing: '1px',
    },
    bannerSubtitle: {
        fontSize: '20px',
        margin: '0 0 24px 0',
        opacity: 0.9,
    },
    bannerBadge: {
        display: 'inline-block',
        backgroundColor: 'rgba(255,255,255,0.2)',
        padding: '8px 20px',
        borderRadius: '20px',
        fontSize: '16px',
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px',
    },
    sectionTitle: {
        color: 'white',
        fontSize: '28px',
        marginBottom: '24px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '24px',
    },
};

export default HomePage;