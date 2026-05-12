import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { FaTicketAlt, FaSearch, FaInfoCircle } from 'react-icons/fa';
import { MdHome, MdShoppingCart, MdLogin } from 'react-icons/md';


function Header({ user, cart }) {
    const navigate = useNavigate();

    // Стан для hover — відстежуємо яка кнопка зараз під курсором
    const [hoveredLink, setHoveredLink] = useState(null);

    const navLinkStyle = (name) => ({
        color: hoveredLink === name ? '#e94560' : 'white',
        textDecoration: 'none',
        fontSize: '15px',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 16px',
        borderRadius: '8px',
        backgroundColor: hoveredLink === name ? 'rgba(233, 69, 96, 0.15)' : 'transparent',
        transition: 'all 0.2s ease',
    });

    return (
        <header style={styles.header}>
            {/* Логотип */}
            <div style={styles.logo} onClick={() => navigate('/')}>
                <FaTicketAlt size={22} color="#e94560" />
                <span>TicketHub</span>
            </div>

            {/* Навігація */}
            <nav style={styles.nav}>
                <Link
                    to="/"
                    style={navLinkStyle('home')}
                    onMouseEnter={() => setHoveredLink('home')}
                    onMouseLeave={() => setHoveredLink(null)}
                >
                    <MdHome size={20} />
                    Головна
                </Link>

                <Link
                    to="/search"
                    style={navLinkStyle('search')}
                    onMouseEnter={() => setHoveredLink('search')}
                    onMouseLeave={() => setHoveredLink(null)}
                >
                    <FaSearch size={16} />
                    Пошук
                </Link>

                <Link
                    to="/about"
                    style={navLinkStyle('about')}
                    onMouseEnter={() => setHoveredLink('about')}
                    onMouseLeave={() => setHoveredLink(null)}
                >
                    <FaInfoCircle size={16} />
                    Про нас
                </Link>

                {user ? (
                    <>
            <span style={styles.username}>
              👤 {user.name}
            </span>
                        <Link
                            to="/profile"
                            style={navLinkStyle('cart')}
                            onMouseEnter={() => setHoveredLink('cart')}
                            onMouseLeave={() => setHoveredLink(null)}
                        >
                            <MdShoppingCart size={20} />
                            Кошик ({cart ? cart.length : 0})
                        </Link>
                    </>
                ) : (
                    <Link
                        to="/login"
                        style={navLinkStyle('login')}
                        onMouseEnter={() => setHoveredLink('login')}
                        onMouseLeave={() => setHoveredLink(null)}
                    >
                        <MdLogin size={20} />
                        Увійти
                    </Link>
                )}
            </nav>
        </header>
    );
}

const styles = {
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 40px',
        backgroundColor: '#1a1a2e',
        color: 'white',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
    },
    logo: {
        fontSize: '22px',
        fontWeight: '800',
        cursor: 'pointer',
        color: '#e94560',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        letterSpacing: '1px',
    },
    nav: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    username: {
        color: '#e94560',
        fontWeight: '700',
        fontSize: '15px',
        padding: '8px 12px',
    },
};

export default Header;