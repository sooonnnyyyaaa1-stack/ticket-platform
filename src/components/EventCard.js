import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { FcCalendar } from "react-icons/fc";
import { IoLocationSharp } from "react-icons/io5";
import { FaCreditCard } from "react-icons/fa";

function EventCard({ event }) {
    const navigate = useNavigate();
    const [hovered, setHovered] = useState(false);

    return (
        <div style={{
            ...styles.card,
            transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
            boxShadow: hovered
                ? '0 12px 30px rgba(233, 69, 96, 0.3)'
                : '0 4px 15px rgba(0,0,0,0.2)',
        }}
             onMouseEnter={() => setHovered(true)}
             onMouseLeave={() => setHovered(false)}
        >
            <img src={event.image} alt={event.title} style={styles.image} />
            <span style={styles.category}>{event.category}</span>

            <div style={styles.body}>
                <h3 style={styles.title}>{event.title}</h3>

                <p style={styles.info}><FcCalendar /> {event.date} о {event.time}</p>
                <p style={styles.info}><IoLocationSharp color="#E94560FF" /> {event.location}</p>
                <p style={styles.price}><FaCreditCard color="#FFCE1F" /> {event.price} грн</p>

                <button
                    style={{
                        ...styles.button,
                        backgroundColor: hovered ? '#c73652' : '#e94560',
                    }}
                    onClick={() => navigate(`/event/${event.id}`)}
                >
                    Детальніше
                </button>
            </div>
        </div>
    );
}

const styles = {
    card: {
        backgroundColor: '#16213e',
        borderRadius: '12px',
        overflow: 'hidden',
        color: 'white',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '200px',
        objectFit: 'cover',
    },
    category: {
        position: 'absolute',
        top: '12px',
        left: '12px',
        backgroundColor: '#e94560',
        color: 'white',
        padding: '4px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 'bold',
    },
    body: {
        padding: '16px',
    },
    title: {
        margin: '0 0 10px 0',
        fontSize: '18px',
        fontWeight: 'bold',
    },
    info: {
        margin: '4px 0',
        fontSize: '14px',
        color: '#a8a8b3',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    price: {
        margin: '10px 0',
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#e94560',
    },
    button: {
        width: '100%',
        padding: '10px',
        backgroundColor: '#e94560',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '15px',
        cursor: 'pointer',
        marginTop: '8px',
    },
};

export default EventCard;