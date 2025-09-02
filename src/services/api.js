// client/src/pages/CustomerListPage.js
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = 'https://customer-management-app-server-1.onrender.com/api';

const CustomerListPage = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchCustomers = useCallback(async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_URL}/customers?page=${page}&first_name=${searchTerm}`);
            setCustomers(response.data.data);
            setTotalPages(response.data.totalPages);
            setError('');
        } catch (err) {
            setError('Failed to fetch customers.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [page, searchTerm]);

    useEffect(() => {
        fetchCustomers();
    }, [fetchCustomers]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this customer and all their addresses?')) {
            try {
                await axios.delete(`${API_URL}/customers/${id}`);
                fetchCustomers(); // Refresh list after delete
            } catch (err) {
                setError('Failed to delete customer.');
                console.error(err);
            }
        }
    };

    return (
        <div>
            <h1>Customers</h1>
            <Link to="/customers/new" className="btn">Add New Customer</Link>
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search by first name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            {loading && <p className="loading">Loading...</p>}
            {error && <p className="error">{error}</p>}
            {!loading && !error && (
                <>
                    <table>
                        <thead>
                            <tr>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Phone Number</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.map(customer => (
                                <tr key={customer._id}>
                                    <td>{customer.first_name}</td>
                                    <td>{customer.last_name}</td>
                                    <td>{customer.phone_number}</td>
                                    <td>
                                        <Link to={`/customers/${customer._id}`} className="btn btn-secondary">View</Link>
                                        <Link to={`/customers/${customer._id}/edit`} className="btn">Edit</Link>
                                        <button onClick={() => handleDelete(customer._id)} className="btn btn-danger">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="pagination">
                        <button onClick={() => setPage(p => Math.max(p - 1, 1))} disabled={page === 1}>
                            Previous
                        </button>
                        <span>Page {page} of {totalPages}</span>
                        <button onClick={() => setPage(p => Math.min(p + 1, totalPages))} disabled={page === totalPages}>
                            Next
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default CustomerListPage;