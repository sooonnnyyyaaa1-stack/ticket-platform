import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import EventPage from './pages/EventPage';
import ProfilePage from './pages/ProfilePage';
import SearchPage from './pages/SearchPage';
import AboutPage from './pages/AboutPage';
import './App.css';

function App() {
    const [user, setUser] = useState(null);
    const [cart, setCart] = useState([]);

    const addToCart = (event) => {
        setCart(prev => [...prev, event]);
    };

    const logout = () => {
        setUser(null);
        setCart([]);
    };

    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage user={user} cart={cart} />} />
                <Route path="/login" element={<LoginPage setUser={setUser} />} />
                <Route path="/event/:id" element={<EventPage user={user} addToCart={addToCart} />} />
                <Route path="/profile" element={<ProfilePage user={user} cart={cart} logout={logout} />} />
                <Route path="/search" element={<SearchPage user={user} cart={cart} />} />
                <Route path="/about" element={<AboutPage user={user} cart={cart} />} />
            </Routes>
        </Router>
    );
}

export default App;