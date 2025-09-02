import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { LuUsers, LuMapPin, LuGitBranch } from "react-icons/lu";
import './DashboardPage.css';

const API_URL = 'https://customer-management-app-server-1.onrender.com/api';

const DashboardPage = () => {
    const [stats, setStats] = useState({ totalCustomers: 0, totalAddresses: 0, multiAddressCustomers: 0 });
    const [recentCustomers, setRecentCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const allCustomersRes = await axios.get(`${API_URL}/customers?limit=1000`);
                const customers = allCustomersRes.data.data;
                const totalCustomers = customers.length;
                const totalAddresses = customers.reduce((sum, cust) => sum + cust.addresses.length, 0);
                const multiAddressCustomers = customers.filter(c => c.addresses.length > 1).length;
                setStats({ totalCustomers, totalAddresses, multiAddressCustomers });

                const recentCustomersRes = await axios.get(`${API_URL}/customers?limit=5&sort=createdAt_desc`);
                setRecentCustomers(recentCustomersRes.data.data);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="loading">Loading Dashboard...</div>;

    return (
        <div>
            <div className="page-header"><h1>Customer Management Dashboard</h1></div>
            <div className="stats-grid">
                <div className="stat-card"><LuUsers size={32} /><div><h3>Total Customers</h3><p>{stats.totalCustomers}</p></div></div>
                <div className="stat-card"><LuMapPin size={32} /><div><h3>Registered Addresses</h3><p>{stats.totalAddresses}</p></div></div>
                <div className="stat-card"><LuGitBranch size={32} /><div><h3>Multiple Addresses</h3><p>{stats.multiAddressCustomers}</p></div></div>
            </div>
            <h2>Quick Actions</h2>
            <div className="quick-actions">
                <Link to="/customers/new" className="btn action-btn">Add New Customer</Link>
                <Link to="/customers" className="btn action-btn">View All Customers</Link>
                <Link to="/search" className="btn action-btn">Search by Location</Link>
            </div>
            <h2>Recent Customers</h2>
            <div className="recent-customers-list">
                {recentCustomers.map(customer => (
                    <div key={customer._id} className="recent-customer-item">
                        <div>
                            <p className="customer-name">{customer.first_name} {customer.last_name}</p>
                            <p className="customer-email">{customer.email}</p>
                        </div>
                        <Link to={`/customers/${customer._id}`} className="btn btn-secondary">Edit</Link>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default DashboardPage;