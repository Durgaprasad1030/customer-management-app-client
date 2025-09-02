// client/src/components/Sidebar.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LuLayoutDashboard, LuUsers, LuSquarePlus, LuSearch } from "react-icons/lu";
import './Sidebar.css';

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>CustomerManager</h2>
            </div>
            <nav className="sidebar-nav">
                <NavLink to="/dashboard" end className="nav-link">
                    <LuLayoutDashboard /> Dashboard
                </NavLink>
                <NavLink to="/customers" end className="nav-link">
                    <LuUsers /> All Customers
                </NavLink>
                <NavLink to="/customers/new" className="nav-link">
                    <LuSquarePlus /> Add Customer
                </NavLink>
                <NavLink to="/search" end className="nav-link">
                    <LuSearch /> Search
                </NavLink>
            </nav>
        </div>
    );
};

export default Sidebar;
