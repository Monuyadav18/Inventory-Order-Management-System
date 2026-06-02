import React, { useState, useEffect } from 'react';
import api from '../api';

function Products() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', sku: '', description: '', price: '', stock: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products/');
      setProducts(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock, 10)
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post('/products/', payload);
      }
      
      fetchProducts();
      setFormData({ name: '', sku: '', description: '', price: '', stock: '' });
      setEditingId(null);
    } catch (error) {
      setError(error.response?.data?.detail || "Error saving product");
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      sku: product.sku,
      description: product.description || '',
      price: product.price,
      stock: product.stock
    });
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.delete(`/products/${id}`);
        fetchProducts();
      } catch (error) {
        alert(error.response?.data?.detail || "Error deleting product");
      }
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', sku: '', description: '', price: '', stock: '' });
    setError(null);
  };

  return (
    <div>
      <h1>Products</h1>
      <div className="glass-panel" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '16px' }}>{editingId ? "Edit Product" : "Add New Product"}</h3>
        {error && <div style={{ color: 'var(--danger)', marginBottom: '16px', fontWeight: 'bold' }}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <div className="form-group"><input className="form-control" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required /></div>
          <div className="form-group"><input className="form-control" name="sku" placeholder="SKU" value={formData.sku} onChange={handleChange} required /></div>
          <div className="form-group"><input className="form-control" name="description" placeholder="Description" value={formData.description} onChange={handleChange} /></div>
          <div className="form-group"><input className="form-control" type="number" step="0.01" min="0" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required /></div>
          <div className="form-group"><input className="form-control" type="number" min="0" name="stock" placeholder="Stock" value={formData.stock} onChange={handleChange} required /></div>
          
          <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', marginBottom: '20px' }}>
            <button className="btn" type="submit">{editingId ? "Update" : "Add Product"}</button>
            {editingId && <button className="btn btn-secondary" type="button" onClick={cancelEdit}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="glass-panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>SKU</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.sku}</td>
                <td>${p.price.toFixed(2)}</td>
                <td>{p.stock}</td>
                <td style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-secondary" style={{ padding: '6px 12px' }} onClick={() => handleEdit(p)}>Edit</button>
                  <button className="btn" style={{ padding: '6px 12px', background: 'var(--danger)' }} onClick={() => handleDelete(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;
