import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [qty, setQty] = useState(1);

    // Mock data
    const product = {
        _id: id,
        name: 'Premium Cement',
        price: 12.99,
        description: 'High quality cement for all your construction needs. Fast drying and durable.',
        image: 'https://placehold.co/600x400',
        category: 'Construction',
        stock: 50
    };

    const handleAddToCart = () => {
        addToCart(product, Number(qty));
        alert('Product added to cart!');
    };

    return (
        <div className="container product-details-page">
            <div className="product-gallery">
                <img src={product.image} alt={product.name} />
            </div>

            <div className="product-main-info">
                <span className="badge-category">{product.category}</span>
                <h1>{product.name}</h1>
                <div className="price-box">
                    ${product.price} <span className="unit">/ unit</span>
                </div>

                <p className="description">{product.description}</p>

                <div className="actions">
                    <input
                        type="number"
                        min="1"
                        value={qty}
                        onChange={(e) => setQty(e.target.value)}
                        className="qty-input"
                    />
                    <button className="btn btn-primary add-cart-btn" onClick={handleAddToCart}>
                        Add to Cart
                    </button>
                </div>

                <div className="meta">
                    <p>Stock: <strong>{product.stock} items</strong></p>
                    <p>Delivery: <strong>2-3 Business Days</strong></p>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
