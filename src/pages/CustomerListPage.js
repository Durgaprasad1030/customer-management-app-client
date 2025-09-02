import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Link, useSearchParams } from 'react-router-dom';
import { LuSearch } from 'react-icons/lu';
import CustomerCard from '../components/CustomerCard';
import './CustomerListPage.css';

const API_URL = 'https://customer-management-app-server-1.onrender.com/api';

const CustomerListPage = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();

    // State to manage the filter inputs
    const [filters, setFilters] = useState({
        search: searchParams.get('search') || '',
        city: searchParams.get('city') || '',
        state: searchParams.get('state') || '',
        pin_code: searchParams.get('pin_code') || ''
    });

    const fetchCustomers = useCallback(async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_URL}/customers?${searchParams.toString()}`);
            const customersWithAddresses = await Promise.all(
                response.data.data.map(c => axios.get(`${API_URL}/customers/${c._id}`).then(res => res.data.data))
            );
            setCustomers(customersWithAddresses);
            setError('');
        } catch (err) {
            setError('Failed to fetch customers.');
        } finally {
            setLoading(false);
        }
    }, [searchParams]);

    useEffect(() => {
        fetchCustomers();
    }, [fetchCustomers]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    // Update URL search params when filters change
    useEffect(() => {
        const handler = setTimeout(() => {
            const cleanParams = Object.fromEntries(Object.entries(filters).filter(([_, v]) => v));
            setSearchParams(cleanParams);
        }, 500); // Debounce
        return () => clearTimeout(handler);
    }, [filters, setSearchParams]);


    const clearFilters = () => {
        setFilters({ search: '', city: '', state: '', pin_code: '' });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to permanently delete this customer?')) {
            try {
                await axios.delete(`${API_URL}/customers/${id}`);
                fetchCustomers();
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to delete customer.');
            }
        }
    };

    return (
        <div>
            <div className="page-header">
                <h1>Customer Management</h1>
                <Link to="/customers/new" className="btn">Add Customer</Link>
            </div>

            {/* NEW SEARCH AND FILTER CARD */}
            <div className="filter-card">
                <div className="filter-card-header">
                    <LuSearch size={24} />
                    <h3>Search & Filter</h3>
                </div>
                <div className="filter-inputs">
                    <input type="text" name="search" placeholder="Search customers..." value={filters.search} onChange={handleFilterChange} />
                    <input type="text" name="city" placeholder="Filter by city" value={filters.city} onChange={handleFilterChange} />
                    <input type="text" name="state" placeholder="Filter by state" value={filters.state} onChange={handleFilterChange} />
                    <input type="text" name="pin_code" placeholder="Filter by PIN code" value={filters.pin_code} onChange={handleFilterChange} />
                    <button onClick={clearFilters} className="btn btn-secondary">Clear Filters</button>
                </div>
            </div>

            {error && <p className="error">{error}</p>}
            
            {loading ? (
                <div className="loading">Loading Customers...</div>
            ) : (
                <div className="customer-grid">
                    {customers.length > 0 ? (
                        customers.map(customer => <CustomerCard key={customer._id} customer={customer} onDelete={handleDelete} />)
                    ) : ( <p>No customers found for the current criteria.</p> )}
                </div>
            )}
        </div>
    );
};

export default CustomerListPage;