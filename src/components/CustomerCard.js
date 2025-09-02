// client/src/components/CustomerCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { LuPen, LuTrash2, LuMapPin } from 'react-icons/lu';
import './CustomerCard.css';

const CustomerCard = ({ customer, onDelete }) => {
    const primaryAddress = customer.addresses.find(addr => addr.status === 'Primary') || customer.addresses[0];

    return (
        <div className="customer-card">
            <div className="card-header">
                <h3>{customer.first_name} {customer.last_name}</h3>
                <span className="address-badge">
                    {customer.addresses.length} {customer.addresses.length > 1 ? 'Addresses' : 'Address'}
                </span>
            </div>
            <div className="card-body">
                <p className="customer-info">{customer.email}</p>
                <p className="customer-info">{customer.phone_number}</p>
                {primaryAddress && (
                    <div className="primary-address-info">
                        <LuMapPin />
                        <span>{primaryAddress.address_details}, {primaryAddress.city}</span>
                    </div>
                )}
            </div>
            <div className="card-footer">
                <Link to={`/customers/${customer._id}`} className="btn btn-secondary">
                    <LuPen /> Edit
                </Link>
                <button onClick={() => onDelete(customer._id)} className="btn btn-danger">
                    <LuTrash2 /> Delete
                </button>
            </div>
        </div>
    );
};

export default CustomerCard;