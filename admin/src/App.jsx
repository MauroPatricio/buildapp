import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import './styles/admin.css';

function App() {
  return (
    <Router>
      <div className="admin-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            {/* <Route path="/orders" element={<Orders />} /> */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
