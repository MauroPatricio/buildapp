import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaBox, FaShoppingBag, FaUsers, FaChartBar } from 'react-icons/fa';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                Build<span>Prime</span> Admin
            </div>
            <ul className="sidebar-menu">
                <li>
                    <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                        <FaHome /> Dashboard
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/products" className={({ isActive }) => isActive ? 'active' : ''}>
                        <FaBox /> Products
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/orders" className={({ isActive }) => isActive ? 'active' : ''}>
                        <FaShoppingBag /> Orders
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/users" className={({ isActive }) => isActive ? 'active' : ''}>
                        <FaUsers /> Users
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/analytics" className={({ isActive }) => isActive ? 'active' : ''}>
                        <FaChartBar /> Analytics
                    </NavLink>
                </li>
            </ul>
        </aside>
    );
};

export default Sidebar;
