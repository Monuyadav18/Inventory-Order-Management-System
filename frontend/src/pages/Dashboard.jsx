import React, { useEffect, useState } from 'react';
import api from '../api';

function Dashboard() {
  const [stats, setStats] = useState({ products: 0, customers: 0, orders: 0 });
  const [lowStockProducts, setLowStockProducts] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, customersRes, ordersRes] = await Promise.all([
          api.get('/products/'),
          api.get('/customers/'),
          api.get('/orders/')
        ]);
        
        const products = productsRes.data;
        setStats({
          products: products.length,
          customers: customersRes.data.length,
          orders: ordersRes.data.length
        });
        
        // Find products with stock < 10
        const lowStock = products.filter(p => p.stock < 10);
        setLowStockProducts(lowStock);
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1>Dashboard Overview</h1>
      <div className="dashboard-grid" style={{ marginBottom: '32px' }}>
        <div className="glass-panel stat-card">
          <div className="stat-label">Total Products</div>
          <div className="stat-value">{stats.products}</div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-label">Total Customers</div>
          <div className="stat-value">{stats.customers}</div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-label">Total Orders</div>
          <div className="stat-value">{stats.orders}</div>
        </div>
      </div>
      
      <h2>Alerts & Notifications</h2>
      <div className="glass-panel" style={{ marginTop: '16px' }}>
        <h3 style={{ marginBottom: '16px', color: 'var(--danger)' }}>Low Stock Products</h3>
        {lowStockProducts.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>All products are well stocked.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Current Stock</th>
              </tr>
            </thead>
            <tbody>
              {lowStockProducts.map(p => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.sku}</td>
                  <td style={{ color: 'var(--danger)', fontWeight: 'bold' }}>{p.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
