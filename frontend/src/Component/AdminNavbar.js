import React from 'react';
import { Link } from 'react-router-dom';
import LogoutButton from './LogoutButton';

const AdminNavbar = () => {
  return (
    <nav style={navbarStyle}>
      <h2 style={{ textAlign: 'center', color: '#5a3e2b' }}>🚦 Lane Logic</h2>
      <Link to="/AdminDash" style={linkStyle}>🏠 Dashboard</Link>
      <Link to="/admin/manage-user" style={linkStyle}>👤 Manage Users</Link>
      <Link to="/admin/manage-llr" style={linkStyle}>📜 Manage LLR</Link>
      <Link to="/admin/manage-dl" style={linkStyle}>🚗 Manage DL</Link>
      <Link to="/admin/manage-vehicle" style={linkStyle}>🚘 Manage Vehicles</Link>
      <Link to="/admin/settings" style={linkStyle}>⚙️ Settings</Link>
      <LogoutButton />
    </nav>
  );
};

const navbarStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
  padding: '20px',
  background: '#f8f1e4', 
  height: '100vh',
  width: '250px',
  position: 'fixed',
  overflowY: 'auto',
  boxShadow: '2px 0 10px rgba(0, 0, 0, 0.1)',
};

const linkStyle = {
  color: '#5a3e2b', 
  textDecoration: 'none',
  fontSize: '18px',
  padding: '12px 0',
  borderBottom: '1px solid #d9c3a7',
  transition: '0.3s',
};

const hoverStyle = {
  background: '#e0c9a6',
  padding: '12px',
  borderRadius: '5px',
};

export default AdminNavbar;
