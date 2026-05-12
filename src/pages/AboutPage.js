import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FaTicketAlt, FaUsers, FaHeart, FaShieldAlt } from 'react-icons/fa';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';

// Компонент одного лічильника
function AnimatedCounter({ target, suffix = '' }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Скільки кроків і як швидко
        const duration = 2000; // 2 секунди
        const steps = 60;
        const stepValue = target / steps;
        const stepTime = duration / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += stepValue;
            if (current >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, stepTime);

        // Очищаємо таймер коли компонент зникає
        return () => clearInterval(timer);
    }, [target]);

    return (
        <span>{count}{suffix}</span>
    );
}

function AboutPage({ user, cart }) {
    return (
        <div style={styles.page}>
            <Header user={user} cart={cart} />

            {/* Головний банер */}
            <div style={styles.banner}>
                <FaTicketAlt size={48} color="#e94560" />
                <h1 style={styles.bannerTitle}>Про TicketHub</h1>
                <p style={styles.bannerSubtitle}>
                    Ми робимо купівлю квитків простою, швидкою та зручною
                </p>
            </div>

            <div style={styles.container}>

                {/* Наша місія */}
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Наша місія</h2>
                    <p style={styles.sectionText}>
                        TicketHub — це сучасна платформа для купівлі квитків на найкращі заходи України.
                        Ми віримо що кожна людина заслуговує на яскраві враження та незабутні моменти.
                        Наша мета — зробити доступ до культурних подій максимально простим та зручним
                        для кожного.
                    </p>
                </div>

                {/* Цифри з анімацією */}
                <div style={styles.statsGrid}>
                    <div style={styles.statCard}>
                        <p style={styles.statNumber}>
                            <AnimatedCounter target={500} suffix="+" />
                        </p>
                        <p style={styles.statLabel}>Заходів щомісяця</p>
                    </div>
                    <div style={styles.statCard}>
                        <p style={styles.statNumber}>
                            <AnimatedCounter target={50} suffix="k+" />
                        </p>
                        <p style={styles.statLabel}>Задоволених клієнтів</p>
                    </div>
                    <div style={styles.statCard}>
                        <p style={styles.statNumber}>
                            <AnimatedCounter target={20} suffix="+" />
                        </p>
                        <p style={styles.statLabel}>Міст України</p>
                    </div>
                    <div style={styles.statCard}>
                        <p style={styles.statNumber}>
                            <AnimatedCounter target={3} suffix=" роки" />
                        </p>
                        <p style={styles.statLabel}>На ринку</p>
                    </div>
                </div>

                {/* Наші переваги */}
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Чому обирають нас</h2>
                    <div style={styles.featuresGrid}>

                        <div style={styles.featureCard}>
                            <FaTicketAlt size={32} color="#e94560" />
                            <h3 style={styles.featureTitle}>Великий вибір</h3>
                            <p style={styles.featureText}>
                                Концерти, кіно, вистави, театр — все в одному місці. Знайди захід до душі.
                            </p>
                        </div>

                        <div style={styles.featureCard}>
                            <FaShieldAlt size={32} color="#e94560" />
                            <h3 style={styles.featureTitle}>Безпечна оплата</h3>
                            <p style={styles.featureText}>
                                Всі транзакції захищені. Ми гарантуємо безпеку твоїх даних та платежів.
                            </p>
                        </div>

                        <div style={styles.featureCard}>
                            <FaUsers size={32} color="#e94560" />
                            <h3 style={styles.featureTitle}>Підтримка 24/7</h3>
                            <p style={styles.featureText}>
                                Наша команда завжди готова допомогти. Звертайся в будь-який час.
                            </p>
                        </div>

                        <div style={styles.featureCard}>
                            <FaHeart size={32} color="#e94560" />
                            <h3 style={styles.featureTitle}>З любов'ю до культури</h3>
                            <p style={styles.featureText}>
                                Ми самі любимо заходи і розуміємо що важливо для глядача.
                            </p>
                        </div>

                    </div>
                </div>

                {/* Контакти */}
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Зв'яжіться з нами</h2>
                    <div style={styles.contactsGrid}>

                        <div style={styles.contactCard}>
                            <MdEmail size={28} color="#e94560" />
                            <h4 style={styles.contactTitle}>Email</h4>
                            <p style={styles.contactText}>support@tickethub.ua</p>
                        </div>

                        <div style={styles.contactCard}>
                            <MdPhone size={28} color="#e94560" />
                            <h4 style={styles.contactTitle}>Телефон</h4>
                            <p style={styles.contactText}>+38 (050) 000-00-00</p>
                        </div>

                        <div style={styles.contactCard}>
                            <MdLocationOn size={28} color="#e94560" />
                            <h4 style={styles.contactTitle}>Адреса</h4>
                            <p style={styles.contactText}>м. Київ, вул. Хрещатик, 1</p>
                        </div>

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
    banner: {
        background: 'linear-gradient(135deg, #1a1a2e, #e94560)',
        padding: '80px 40px',
        textAlign: 'center',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
    },
    bannerTitle: {
        fontSize: '48px',
        fontWeight: '800',
        margin: 0,
    },
    bannerSubtitle: {
        fontSize: '18px',
        opacity: 0.9,
        margin: 0,
        maxWidth: '500px',
    },
    container: {
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '60px 20px',
    },
    section: {
        marginBottom: '60px',
    },
    sectionTitle: {
        color: 'white',
        fontSize: '28px',
        fontWeight: '800',
        marginBottom: '24px',
    },
    sectionText: {
        color: '#a8a8b3',
        fontSize: '16px',
        lineHeight: '1.8',
        maxWidth: '800px',
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '60px',
    },
    statCard: {
        backgroundColor: '#16213e',
        borderRadius: '16px',
        padding: '32px',
        textAlign: 'center',
    },
    statNumber: {
        color: '#e94560',
        fontSize: '36px',
        fontWeight: '800',
        margin: '0 0 8px 0',
    },
    statLabel: {
        color: '#a8a8b3',
        fontSize: '14px',
        margin: 0,
    },
    featuresGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: '24px',
    },
    featureCard: {
        backgroundColor: '#16213e',
        borderRadius: '16px',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    featureTitle: {
        color: 'white',
        fontSize: '18px',
        fontWeight: '700',
        margin: 0,
    },
    featureText: {
        color: '#a8a8b3',
        fontSize: '14px',
        lineHeight: '1.7',
        margin: 0,
    },
    contactsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: '24px',
    },
    contactCard: {
        backgroundColor: '#16213e',
        borderRadius: '16px',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    contactTitle: {
        color: 'white',
        fontSize: '16px',
        fontWeight: '700',
        margin: 0,
    },
    contactText: {
        color: '#a8a8b3',
        fontSize: '14px',
        margin: 0,
    },
};

export default AboutPage;