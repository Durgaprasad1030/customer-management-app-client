import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';

const API_URL = 'https://customer-management-app-server-1.onrender.com/api';

const AddressFormPage = () => {
    const { addressId, customerId } = useParams();
    const [formData, setFormData] = useState({ address_details: '', city: '', state: '', pin_code: '', status: 'Primary' });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const isEditing = Boolean(addressId);

    useEffect(() => {
        if (isEditing) {
            axios.get(`${API_URL}/addresses/${addressId}`)
                .then(res => setFormData(res.data.data))
                .catch(() => setError('Failed to load address data.'));
        }
    }, [addressId, isEditing]);

    const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await axios.put(`${API_URL}/addresses/${addressId}`, formData);
            } else {
                await axios.post(`${API_URL}/customers/${customerId}/addresses`, formData);
            }
            navigate(`/customers/${customerId}`);
        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred.');
        }
    };

    return (
        <div>
            <div className="page-header">
                <h1>{isEditing ? 'Edit Address' : 'Add New Address'}</h1>
                <Link to={`/customers/${customerId}`} className="btn btn-secondary">Cancel</Link>
            </div>
            <div className="form-container">
                {error && <p className="error">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group"><label>Address Details</label><input type="text" name="address_details" value={formData.address_details} onChange={handleChange} required /></div>
                    <div className="form-group"><label>City</label><input type="text" name="city" value={formData.city} onChange={handleChange} required /></div>
                    <div className="form-group"><label>State</label><input type="text" name="state" value={formData.state} onChange={handleChange} required /></div>
                    <div className="form-group"><label>Pin Code</label><input type="text" name="pin_code" value={formData.pin_code} onChange={handleChange} required /></div>
                    <div className="form-group">
                        <label>Status</label>
                        <select name="status" value={formData.status} onChange={handleChange}>
                            <option value="Primary">Primary</option>
                            <option value="Secondary">Secondary</option>
                        </select>
                    </div>
                    <button type="submit" className="btn">Save Address</button>
                </form>
            </div>
        </div>
    );
};
export default AddressFormPage;