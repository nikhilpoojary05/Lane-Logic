import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';

const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
 
    localStorage.removeItem('userToken'); // Remove stored tokens if any
    localStorage.removeItem('user_id'); // Remove stored user ID if any
    navigate('/'); 
  };

  return (
    <Button variant="contained" color="secondary" onClick={handleLogout}>
      Logout
    </Button>
  );
};

export default LogoutButton;
