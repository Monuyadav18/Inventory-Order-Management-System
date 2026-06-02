import React, { useState, useEffect } from 'react';
import api from '../api';

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [error, setError] = useState(null);

  const fetchCustomers = async () => {
    try {
      const res = await api.get('/customers/');
      setCustomers(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await api.post('/customers/', formData);
      fetchCustomers();
      setFormData({ name: '', email: '', phone: '' });
    } catch (error) {
      setError(error.response?.data?.detail || "Error adding customer");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this customer? All their orders will be lost.")) {
      try {
        await api.delete(`/customers/${id}`);
        fetchCustomers();
      } catch (error) {
        alert(error.response?.data?.detail || "Error deleting customer");
      }
    }
  };

  return (
    <div>
      <h1>Customers</h1>
      <div className="glass-panel" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '16px' }}>Add New Customer</h3>
        {error && <div style={{ color: 'var(--danger)', marginBottom: '16px', fontWeight: 'bold' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <div className="form-group"><input className="form-control" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required /></div>
          <div className="form-group"><input className="form-control" type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required /></div>
          <div className="form-group"><input className="form-control" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} /></div>
          <button className="btn" type="submit" style={{ height: 'fit-content', marginTop: '8px' }}>Add Customer</button>
        </form>
      </div>

      <div className="glass-panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>
                  <button className="btn" style={{ padding: '6px 12px', background: 'var(--danger)' }} onClick={() => handleDelete(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;
