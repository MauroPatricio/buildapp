import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaSearch, FaHammer } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const { getCartCount } = useCart();

    return (
        <header className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <FaHammer className="logo-icon" />
                    <span>BuildPrime</span>
                </Link>

                <div className="search-bar">
                    <input type="text" placeholder="Search for materials..." />
                    <button><FaSearch /></button>
                </div>

                <nav className="nav-links">
                    <Link to="/cart" className="nav-item">
                        <FaShoppingCart />
                        <span className="badge">{getCartCount()}</span>
                    </Link>
                    <Link to="/login" className="nav-item">
                        <FaUser />
                        <span>Login</span>
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
