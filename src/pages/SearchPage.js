import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { LuSearch, LuFilterX, LuInfo } from 'react-icons/lu';
import './SearchPage.css';

const SearchPage = () => {
    // useSearchParams will read and write to the URL query string
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    // Initialize state from the URL's search parameters
    const [params, setParams] = useState({
        search: searchParams.get('search') || '',
        city: searchParams.get('city') || '',
        state: searchParams.get('state') || '',
        pin_code: searchParams.get('pin_code') || ''
    });

    const handleChange = (e) => {
        setParams({ ...params, [e.target.name]: e.target.value });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        // Remove empty parameters before creating the query string
        const cleanParams = Object.fromEntries(Object.entries(params).filter(([_, v]) => v.trim() !== ''));
        // Navigate with the new search query
        navigate(`/customers?${new URLSearchParams(cleanParams).toString()}`);
    };

    const handleClear = () => {
        // Clear the form state
        setParams({ search: '', city: '', state: '', pin_code: '' });
        // Clear the URL query string
        setSearchParams({});
    };
    
    return (
        <div>
            <div className="page-header">
                <div>
                    <h1>Advanced Search</h1>
                    <p className="page-subtitle">Search customers by name, location, or contact information</p>
                </div>
            </div>

            {/* Search Criteria Card */}
            <div className="form-container">
                <div className="form-header">
                    <LuSearch size={24} />
                    <h3>Search Criteria</h3>
                </div>
                <form onSubmit={handleSearch}>
                    <div className="search-grid">
                        <div className="form-group">
                            <label>Customer Name, Email, or Phone</label>
                            <input type="text" name="search" placeholder="Enter name, email, or phone..." value={params.search} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>City</label>
                            <input type="text" name="city" placeholder="Enter city name..." value={params.city} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>State</label>
                            <input type="text" name="state" placeholder="Enter state name..." value={params.state} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>PIN Code</label>
                            <input type="text" name="pin_code" placeholder="Enter PIN code..." value={params.pin_code} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="btn"><LuSearch /> Search Customers</button>
                        <button type="button" onClick={handleClear} className="btn btn-secondary"><LuFilterX /> Clear All</button>
                    </div>
                </form>
            </div>

            {/* Search Tips Card */}
            <div className="tips-card">
                <div className="form-header">
                    <LuInfo size={24} />
                    <h3>Search Tips</h3>
                </div>
                <div className="tips-grid">
                    <div className="tip-column">
                        <h4>Name & Contact Search</h4>
                        <ul>
                            <li>Search by first name, last name, or full name</li>
                            <li>Enter email address for exact matches</li>
                            <li>Use phone numbers (with or without formatting)</li>
                        </ul>
                    </div>
                    <div className="tip-column">
                        <h4>Location Search</h4>
                        <ul>
                            <li>Search by city, state, or PIN code</li>
                            <li>Partial matches are supported</li>
                            <li>Combine multiple criteria for precise results</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchPage;