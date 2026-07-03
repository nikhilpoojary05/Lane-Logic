import React from 'react';
import { Link } from 'react-router-dom';
import LogoutButton from './LogoutButton';
import { Button } from '@mui/material';

const StaffNavbar = () => {
  return (
    <nav style={navbarStyle}>
      <h2 style={{ textAlign: 'center', color: '#5a3e2b' }}>🚦 Lane Logic</h2>
      <Link to="/StaffDash" style={linkStyle}>🏠 Dashboard</Link>
      <Link to="/staff/manage-vehicle" style={linkStyle}>🚘 Manage Vehicles</Link>
      <Link to="/staff/eval-driving-test" style={linkStyle}>📝 Evaluate Driving Tests</Link>
      <Link to="/staff/settings" style={linkStyle}>⚙️ Settings</Link>
      <Button 
        variant="contained" 
        color="primary" 
        onClick={() => window.open("http://127.0.0.1:5000", "_blank")}
      >
       Traffic Sign
      </Button>
      <Button 
        variant="contained" 
        color="primary" 
        onClick={() => window.open("http://127.0.0.1:8000/", "_blank")}
      >
        Vehicle Count
      </Button>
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

export default StaffNavbar;
