import React, { useState } from 'react';
import { TextField, Button, Typography, Container, Box, Alert } from '@mui/material';
import axios from 'axios';
import UserHeader from "../../Component/UserHeader";

const ChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handlePasswordChange = async () => {
    // Basic validation
    if (newPassword !== confirmPassword) {
      setErrorMessage('New password and confirm password do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setErrorMessage('Password should be at least 6 characters long.');
      return;
    }

    const user_id = localStorage.getItem('user_id'); // Get user_id from local storage

    try {
      const response = await axios.post('http://localhost:5000/api/auth/change-password-user', {
        user_id,
        currentPassword,
        newPassword,
      });

      if (response.data.success) {
        setSuccessMessage('Password changed successfully!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setErrorMessage('');
      } else {
        setErrorMessage('Incorrect current password.');
      }
    } catch (error) {
      setErrorMessage('An error occurred. Please try again.');
    }
  };

  return (
    <div>
      <UserHeader />
    
      {/* Password Change Form */}
      <div className="container-xxl py-5">
        <div className="container">
          
          {/* Alert Messages */}
          {errorMessage && (
            <div className="row mb-4">
              <div className="col-md-8 mx-auto">
                <div className="bg-danger text-white p-3 rounded">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {errorMessage}
                </div>
              </div>
            </div>
          )}
          
          {successMessage && (
            <div className="row mb-4">
              <div className="col-md-8 mx-auto">
                <div className="bg-success text-white p-3 rounded">
                  <i className="bi bi-check-circle me-2"></i>
                  {successMessage}
                </div>
              </div>
            </div>
          )}
          
          <div className="row g-4">
            <div className="col-md-8 mx-auto wow fadeIn" data-wow-delay="0.1s">
              <div className="service-item border h-100 p-5">
                <div className="row mb-4">
                  <div className="col-12">
                    <div className="btn-square bg-light rounded-circle mx-auto mb-4" style={{ width: 64, height: 64 }}>
                      <img className="img-fluid" src="img/icon/icon-3.png" alt="Password Icon" />
                    </div>
                    <h4 className="text-center mb-4">Update Your Password</h4>
                  </div>
                </div>
                
                <div className="row mb-4">
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        type="password"
                        className="form-control"
                        id="currentPassword"
                        placeholder="Current Password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                      />
                      <label htmlFor="currentPassword">Current Password</label>
                    </div>
                    
                    <div className="form-floating mb-3">
                      <input
                        type="password"
                        className="form-control"
                        id="newPassword"
                        placeholder="New Password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                      <label htmlFor="newPassword">New Password</label>
                    </div>
                    
                    <div className="form-floating mb-4">
                      <input
                        type="password"
                        className="form-control"
                        id="confirmPassword"
                        placeholder="Confirm New Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                      <label htmlFor="confirmPassword">Confirm New Password</label>
                    </div>
                    
                    <div className="text-center">
                      <button 
                        className="btn btn-primary py-3 px-5"
                        onClick={handlePasswordChange}
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="row">
                  <div className="col-12">
                    <div className="border-top pt-4">
                      <h5 className="mb-3">Password Requirements:</h5>
                      <ul className="list-unstyled">
                        <li><i className="bi bi-check text-primary me-2"></i>At least 6 characters long</li>
                        
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Footer */}
      <div className="container-fluid py-4" style={{background: '#000000'}}>
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              © <a className="border-bottom" href="#">Traffic 2025</a>, All Right Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
              Designed By <a className="border-bottom" href="#">Team Agnes </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Back to Top */}
      <a href="#" className="btn btn-lg btn-primary btn-lg-square rounded-circle back-to-top"><i className="bi bi-arrow-up" /></a>
    </div>
  );
};

export default ChangePassword;