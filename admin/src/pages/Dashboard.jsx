import React from 'react';
import { FaBox, FaShoppingBag, FaUsers, FaDollarSign } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', Sales: 4000 },
    { name: 'Feb', Sales: 3000 },
    { name: 'Mar', Sales: 2000 },
    { name: 'Apr', Sales: 2780 },
    { name: 'May', Sales: 1890 },
    { name: 'Jun', Sales: 2390 },
];

const StatCard = ({ title, value, icon, color }) => (
    <div className="stat-card">
        <div className="stat-icon" style={{ color: color, backgroundColor: `${color}20` }}>
            {icon}
        </div>
        <div className="stat-info">
            <h3>{value}</h3>
            <p>{title}</p>
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="dashboard-page">
            <div className="page-header">
                <h1 className="page-title">Dashboard Overview</h1>
            </div>

            <div className="card-grid">
                <StatCard title="Total Sales" value="$25,400" icon={<FaDollarSign />} color="#28a745" />
                <StatCard title="Total Orders" value="1,240" icon={<FaShoppingBag />} color="#17a2b8" />
                <StatCard title="Products" value="85" icon={<FaBox />} color="#ffc107" />
                <StatCard title="Customers" value="3,500" icon={<FaUsers />} color="#6610f2" />
            </div>

            <div className="table-container" style={{ padding: '20px', height: '400px' }}>
                <h3 style={{ marginBottom: '20px' }}>Sales Analytics</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="Sales" fill="#0a4d8c" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Dashboard;
