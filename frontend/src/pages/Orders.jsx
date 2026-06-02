import React, { useState, useEffect } from 'react';
import api from '../api';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  
  const [formData, setFormData] = useState({ customer_id: '', product_id: '', quantity: 1 });
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const [ordersRes, customersRes, productsRes] = await Promise.all([
        api.get('/orders/'),
        api.get('/customers/'),
        api.get('/products/')
      ]);
      setOrders(ordersRes.data);
      setCustomers(customersRes.data);
      setProducts(productsRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!formData.customer_id || !formData.product_id) {
      setError("Please select both a customer and a product");
      return;
    }
    
    try {
      await api.post('/orders/', {
        customer_id: parseInt(formData.customer_id),
        items: [
          {
            product_id: parseInt(formData.product_id),
            quantity: parseInt(formData.quantity)
          }
        ]
      });
      fetchData(); // Refreshes orders and products (to show updated stock)
      setFormData({ ...formData, quantity: 1 });
    } catch (error) {
      setError(error.response?.data?.detail || "Error placing order");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to cancel and delete this order? Stock will be restored.")) {
      try {
        await api.delete(`/orders/${id}`);
        fetchData();
      } catch (error) {
        alert(error.response?.data?.detail || "Error deleting order");
      }
    }
  };

  const getCustomerName = (id) => {
    const c = customers.find(c => c.id === id);
    return c ? c.name : `Customer ${id}`;
  };

  const getProductName = (id) => {
    const p = products.find(p => p.id === id);
    return p ? p.name : `Product ${id}`;
  };

  return (
    <div>
      <h1>Orders</h1>
      <div className="glass-panel" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '16px' }}>Place Order</h3>
        {error && <div style={{ color: 'var(--danger)', marginBottom: '16px', fontWeight: 'bold' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div className="form-group">
            <label>Customer</label>
            <select className="form-control" name="customer_id" value={formData.customer_id} onChange={handleChange} required>
              <option value="">Select Customer</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.email})</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Product</label>
            <select className="form-control" name="product_id" value={formData.product_id} onChange={handleChange} required>
              <option value="">Select Product</option>
              {products.map(p => <option key={p.id} value={p.id} disabled={p.stock <= 0}>
                {p.name} - Stock: {p.stock} {p.stock <= 0 ? '(Out of stock)' : ''}
              </option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input className="form-control" type="number" min="1" name="quantity" value={formData.quantity} onChange={handleChange} required />
          </div>
          <button className="btn" type="submit" style={{ marginBottom: '20px' }}>Place Order</button>
        </form>
      </div>

      <div className="glass-panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items Ordered</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>#{o.id}</td>
                <td>{getCustomerName(o.customer_id)}</td>
                <td>
                  <ul style={{ listStyleType: 'none', padding: 0, margin: 0, fontSize: '0.9rem' }}>
                    {o.items.map(item => (
                      <li key={item.id} style={{ color: 'var(--text-secondary)' }}>
                        {item.quantity}x {getProductName(item.product_id)} (@ ${item.unit_price.toFixed(2)})
                      </li>
                    ))}
                  </ul>
                </td>
                <td style={{ fontWeight: 'bold' }}>${o.total_amount.toFixed(2)}</td>
                <td><span style={{color: 'var(--success)', fontWeight: 'bold', fontSize: '0.85rem', padding: '4px 8px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px'}}>{o.status.toUpperCase()}</span></td>
                <td>
                  <button className="btn" style={{ padding: '6px 12px', background: 'var(--danger)' }} onClick={() => handleDelete(o.id)}>Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
