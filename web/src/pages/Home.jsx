import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css';
import { FaArrowRight } from 'react-icons/fa';

const Home = () => {
    const [products, setProducts] = useState([]);

    // Mock data for now, replace with API call later
    useEffect(() => {
        // axios.get('http://127.0.0.1:5000/api/products').then(...)
        setProducts([
            { _id: '1', name: 'Premium Cement', price: 12.99, image: 'https://placehold.co/300x200', category: 'Construction' },
            { _id: '2', name: 'Steel Rods', price: 45.50, image: 'https://placehold.co/300x200', category: 'Structure' },
            { _id: '3', name: 'Ceramic Tiles', price: 22.00, image: 'https://placehold.co/300x200', category: 'Flooring' },
            { _id: '4', name: 'Wall Paint', price: 18.75, image: 'https://placehold.co/300x200', category: 'Finishing' },
        ]);
    }, []);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <h1>Build Your Dream Project</h1>
                    <p>Premium construction materials delivered to your doorstep.</p>
                    <button className="btn btn-primary">
                        Shop Now <FaArrowRight />
                    </button>
                </div>
            </section>

            {/* Featured Products */}
            <section className="container section-products">
                <h2 className="section-title">Featured Materials</h2>
                <div className="grid-products">
                    {products.map(product => (
                        <div key={product._id} className="card product-card">
                            <img src={product.image} alt={product.name} className="product-image" />
                            <div className="product-info">
                                <span className="product-category">{product.category}</span>
                                <h3>{product.name}</h3>
                                <div className="product-footer">
                                    <span className="price">${product.price.toFixed(2)}</span>
                                    <Link to={`/product/${product._id}`} className="btn btn-secondary btn-sm">
                                        View
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
