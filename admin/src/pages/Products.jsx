import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

const Products = () => {
    const [products, setProducts] = useState([
        { _id: '1', name: 'Premium Cement', category: 'Construction', price: 12.99, stock: 150 },
        { _id: '2', name: 'Steel Rods', category: 'Structure', price: 45.50, stock: 80 },
        { _id: '3', name: 'Ceramic Tiles', category: 'Flooring', price: 22.00, stock: 200 },
    ]);

    return (
        <div className="products-page">
            <div className="page-header">
                <h1 className="page-title">Products Management</h1>
                <button className="btn-primary">
                    <FaPlus /> Add Product
                </button>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product._id}>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>${product.price.toFixed(2)}</td>
                                <td>
                                    <span style={{
                                        color: product.stock < 20 ? 'red' : 'green',
                                        fontWeight: 'bold'
                                    }}>
                                        {product.stock}
                                    </span>
                                </td>
                                <td>
                                    <button className="action-btn btn-edit"><FaEdit /></button>
                                    <button className="action-btn btn-delete"><FaTrash /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Products;
