import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { LuArrowLeft, LuUser, LuMapPin } from 'react-icons/lu';
import './CustomerFormPage.css';

const API_URL = 'https://customer-management-app-server-1.onrender.com/api';

const CustomerFormPage = () => {
    const [formData, setFormData] = useState({
        first_name: '', last_name: '', email: '', phone_number: '',
        address_details: '', city: '', state: '', pin_code: '', country: 'USA'
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Rename address_details to street_address for validation clarity if needed
        const requiredFields = ['first_name', 'last_name', 'email', 'phone_number', 'address_details', 'city', 'state', 'pin_code', 'country'];
        for (const field of requiredFields) {
            if (!formData[field].trim()) {
                setError(`Please fill all required fields. Missing: ${field.replace('_', ' ')}`);
                return;
            }
        }
        try {
            await axios.post(`${API_URL}/customers`, formData);
            navigate('/customers');
        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred.');
        }
    };

    return (
        <div>
            <div className="page-header">
                <div>
                    <button onClick={() => navigate(-1)} className="btn btn-secondary back-button">
                        <LuArrowLeft /> Back
                    </button>
                    <h1>Add New Customer</h1>
                    <p className="page-subtitle">Create a new customer record</p>
                </div>
            </div>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit}>
                {/* Personal Information Card */}
                <div className="form-container">
                    <div className="form-header">
                        <LuUser size={24} />
                        <h3>Personal Information</h3>
                    </div>
                    <div className="form-grid-2col">
                        <div className="form-group"><label>First Name*</label><input type="text" name="first_name" placeholder="Enter first name" value={formData.first_name} onChange={handleChange} /></div>
                        <div className="form-group"><label>Last Name*</label><input type="text" name="last_name" placeholder="Enter last name" value={formData.last_name} onChange={handleChange} /></div>
                        <div className="form-group"><label>Email*</label><input type="text" name="email" placeholder="Enter email address" value={formData.email} onChange={handleChange} /></div>
                        <div className="form-group"><label>Phone Number*</label><input type="text" name="phone_number" placeholder="Enter phone number" value={formData.phone_number} onChange={handleChange} /></div>
                    </div>
                </div>

                {/* Address Information Card */}
                <div className="form-container">
                    <div className="form-header">
                        <LuMapPin size={24} />
                        <h3>Address Information</h3>
                    </div>
                    <div className="form-group">
                        <label>Street Address*</label>
                        <input type="text" name="address_details" placeholder="Enter street address" value={formData.address_details} onChange={handleChange} />
                    </div>
                    <div className="form-grid-3col">
                        <div className="form-group"><label>City*</label><input type="text" name="city" placeholder="Enter city" value={formData.city} onChange={handleChange} /></div>
                        <div className="form-group"><label>State*</label><input type="text" name="state" placeholder="Enter state" value={formData.state} onChange={handleChange} /></div>
                        <div className="form-group"><label>PIN Code*</label><input type="text" name="pin_code" placeholder="Enter PIN code" value={formData.pin_code} onChange={handleChange} /></div>
                    </div>
                     <div className="form-group">
                        <label>Country*</label>
                        <input type="text" name="country" value={formData.country} onChange={handleChange} />
                    </div>
                </div>
                
                <button type="submit" className="btn submit-button btn-primary">Create Customer</button>
            </form>
        </div>
    );
};

export default CustomerFormPage;