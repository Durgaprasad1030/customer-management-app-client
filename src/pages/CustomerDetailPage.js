// client/src/pages/CustomerDetailPage.js
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { LuPen, LuTrash2, LuPlus } from 'react-icons/lu';

const API_URL = 'https://customer-management-app-server-1.onrender.com/api';

const CustomerDetailPage = () => {
    const [customer, setCustomer] = useState(null);
    const [formData, setFormData] = useState({ first_name: '', last_name: '', email: '', phone_number: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const { id } = useParams();

    const fetchCustomer = useCallback(async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_URL}/customers/${id}`);
            const cust = response.data.data;
            setCustomer(cust);
            setFormData({ first_name: cust.first_name, last_name: cust.last_name, email: cust.email, phone_number: cust.phone_number });
            setError('');
        } catch (err) {
            setError('Failed to fetch customer details.');
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => { fetchCustomer(); }, [fetchCustomer]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleUpdateCustomer = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`${API_URL}/customers/${id}`, formData);
            alert('Customer updated successfully!');
            fetchCustomer();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update customer.');
        }
    };

    const handleDeleteAddress = async (addressId) => {
        if (window.confirm('Delete this address?')) {
            try {
                await axios.delete(`${API_URL}/addresses/${addressId}`);
                fetchCustomer();
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to delete address.');
            }
        }
    };
    
    if (loading) return <div className="loading">Loading Customer...</div>;
    if (error && !customer) return <p className="error">{error}</p>;

    return (
        <div>
            <div className="page-header"><h1>Edit Customer</h1><Link to="/customers" className="btn btn-secondary">Back to List</Link></div>
            {error && <p className="error">{error}</p>}
            <div className="form-container">
                <form onSubmit={handleUpdateCustomer}>
                    <h3>Personal Information</h3>
                    <div className="form-group"><label>First Name</label><input type="text" name="first_name" value={formData.first_name} onChange={handleChange} /></div>
                    <div className="form-group"><label>Last Name</label><input type="text" name="last_name" value={formData.last_name} onChange={handleChange} /></div>
                    <div className="form-group"><label>Email</label><input type="text" name="email" value={formData.email} onChange={handleChange} /></div>
                    <div className="form-group"><label>Phone Number</label><input type="text" name="phone_number" value={formData.phone_number} onChange={handleChange} /></div>
                    <button type="submit" className="btn">Update Customer</button>
                </form>
            </div>
            <div style={{marginTop: '32px'}}>
                <div className="page-header"><h2>Addresses ({customer?.addresses.length})</h2><Link to={`/customers/${id}/addresses/new`} className="btn"><LuPlus /> Add Address</Link></div>
                {customer?.addresses.map(addr => (
                    <div key={addr._id} className="address-card">
                        <div>
                            <p><strong>{addr.address_details}</strong>{addr.status === 'Primary' && <span className="primary-badge">Primary</span>}</p>
                            <p>{addr.city}, {addr.state} - {addr.pin_code}</p>
                        </div>
                        <div style={{display: 'flex', gap: '10px'}}>
                            <Link to={`/addresses/${addr._id}/edit/${id}`} className="btn btn-secondary"><LuPen/> Edit</Link>
                            <button onClick={() => handleDeleteAddress(addr._id)} className="btn btn-danger"><LuTrash2/> Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default CustomerDetailPage;