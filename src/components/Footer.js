import { useNavigate } from 'react-router-dom';
import { FaTicketAlt, FaInstagram, FaTelegram, FaFacebook } from 'react-icons/fa';
import { MdEmail, MdPhone } from 'react-icons/md';

function Footer() {
    const navigate = useNavigate();

    return (
        <footer style={styles.footer}>
            <div style={styles.container}>

                {/* Ліва колонка — логотип і опис */}
                <div style={styles.column}>
                    <div style={styles.logo}>
                        <FaTicketAlt size={20} color="#e94560" />
                        <span>TicketHub</span>
                    </div>
                    <p style={styles.description}>
                        Найзручніша платформа для купівлі квитків на концерти, кіно та вистави України.
                    </p>
                    <div style={styles.socials}>
                        <a href="#" style={styles.socialIcon}><FaInstagram size={20} /></a>
                        <a href="#" style={styles.socialIcon}><FaTelegram size={20} /></a>
                        <a href="#" style={styles.socialIcon}><FaFacebook size={20} /></a>
                    </div>
                </div>

                {/* Середня колонка — навігація */}
                <div style={styles.column}>
                    <h4 style={styles.columnTitle}>Навігація</h4>
                    <ul style={styles.list}>
                        <li style={styles.listItem} onClick={() => navigate('/')}>Головна</li>
                        <li style={styles.listItem} onClick={() => navigate('/search')}>Пошук</li>
                        <li style={styles.listItem} onClick={() => navigate('/about')}>Про нас</li>
                        <li style={styles.listItem} onClick={() => navigate('/profile')}>Кошик</li>
                    </ul>
                </div>

                {/* Права колонка — контакти */}
                <div style={styles.column}>
                    <h4 style={styles.columnTitle}>Контакти</h4>
                    <div style={styles.contact}>
                        <MdEmail color="#e94560" size={16} />
                        <span>support@tickethub.ua</span>
                    </div>
                    <div style={styles.contact}>
                        <MdPhone color="#e94560" size={16} />
                        <span>+38 (050) 000-00-00</span>
                    </div>
                </div>

            </div>

            {/* Нижній рядок */}
            <div style={styles.bottom}>
                <p style={styles.bottomText}>© Zahurska Sofiia. Всі права захищені.</p>
            </div>
        </footer>
    );
}

const styles = {
    footer: {
        backgroundColor: '#1a1a2e',
        borderTop: '1px solid #2a2a4a',
        marginTop: '60px',
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '50px 40px',
        display: 'flex',
        gap: '60px',
        justifyContent: 'space-between',
    },
    column: {
        flex: 1,
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '20px',
        fontWeight: '800',
        color: '#e94560',
        marginBottom: '16px',
    },
    description: {
        color: '#a8a8b3',
        fontSize: '14px',
        lineHeight: '1.7',
        marginBottom: '20px',
    },
    socials: {
        display: 'flex',
        gap: '16px',
    },
    socialIcon: {
        color: '#a8a8b3',
        textDecoration: 'none',
        transition: 'color 0.2s',
    },
    columnTitle: {
        color: 'white',
        fontSize: '16px',
        fontWeight: '700',
        marginBottom: '20px',
    },
    list: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    listItem: {
        color: '#a8a8b3',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'color 0.2s',
    },
    contact: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        color: '#a8a8b3',
        fontSize: '14px',
        marginBottom: '14px',
    },
    bottom: {
        borderTop: '1px solid #2a2a4a',
        padding: '20px 40px',
        textAlign: 'center',
    },
    bottomText: {
        color: '#a8a8b3',
        fontSize: '13px',
    },
};

export default Footer;