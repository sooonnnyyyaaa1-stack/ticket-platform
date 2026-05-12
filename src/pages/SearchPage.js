import { useState } from 'react';
import Header from '../components/Header';
import EventCard from '../components/EventCard';
import Footer from '../components/Footer';
import events from '../data/events';
import { FaSearch,FaTheaterMasks } from 'react-icons/fa';


function SearchPage({ user, cart }) {
    const [query, setQuery] = useState('');

    const filtered = events.filter(event =>
        event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.category.toLowerCase().includes(query.toLowerCase()) ||
        event.location.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div style={styles.page}>
            <Header user={user} cart={cart} />

            <div style={styles.container}>

                {/* Заголовок */}
                <h1 style={styles.title}>Пошук заходів</h1>

                {/* Поле пошуку */}
                <div style={styles.searchWrapper}>
                    <FaSearch size={18} color="#a8a8b3" style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Введіть назву, категорію або місто..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={styles.input}
                    />
                    {query && (
                        <button onClick={() => setQuery('')} style={styles.clearButton}>
                            ✕
                        </button>
                    )}
                </div>

                {/* Результати */}
                {query && (
                    <p style={styles.resultsText}>
                        Знайдено результатів: <span style={styles.resultsCount}>{filtered.length}</span>
                    </p>
                )}

                {filtered.length > 0 ? (
                    <div style={styles.grid}>
                        {filtered.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                ) : query ? (
                    <div style={styles.empty}>
                        <p style={styles.emptyIcon}><FaSearch />
                        </p>
                        <p style={styles.emptyText}>Нічого не знайдено</p>
                        <p style={styles.emptyHint}>Спробуй інший запит</p>
                    </div>
                ) : (
                    <div style={styles.empty}>
                        <p style={styles.emptyIcon}><FaTheaterMasks />
                        </p>
                        <p style={styles.emptyText}>Введи запит для пошуку</p>
                        <p style={styles.emptyHint}>Шукай по назві, категорії або місту</p>
                    </div>
                )}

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
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px',
    },
    title: {
        color: 'white',
        fontSize: '32px',
        fontWeight: '800',
        marginBottom: '32px',
    },
    searchWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        marginBottom: '24px',
    },
    searchIcon: {
        position: 'absolute',
        left: '16px',
    },
    input: {
        width: '100%',
        padding: '16px 50px',
        backgroundColor: '#16213e',
        border: '2px solid #2a2a4a',
        borderRadius: '12px',
        color: 'white',
        fontSize: '16px',
        outline: 'none',
        boxSizing: 'border-box',
    },
    clearButton: {
        position: 'absolute',
        right: '16px',
        backgroundColor: 'transparent',
        border: 'none',
        color: '#a8a8b3',
        fontSize: '18px',
        cursor: 'pointer',
        padding: '4px 8px',
    },
    resultsText: {
        color: '#a8a8b3',
        fontSize: '15px',
        marginBottom: '24px',
    },
    resultsCount: {
        color: '#e94560',
        fontWeight: '700',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '24px',
    },
    empty: {
        textAlign: 'center',
        padding: '80px 0',
    },
    emptyIcon: {
        fontSize: '64px',
        marginBottom: '16px',
    },
    emptyText: {
        color: 'white',
        fontSize: '22px',
        fontWeight: '700',
        marginBottom: '8px',
    },
    emptyHint: {
        color: '#a8a8b3',
        fontSize: '15px',
    },
};

export default SearchPage;