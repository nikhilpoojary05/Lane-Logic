import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Validate Email Format
  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleOtpChange = (value, index) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits
    const otpArray = [...otp];
    otpArray[index] = value;
    setOtp(otpArray);
  };

  const sendOTP = async () => {
    if (!email) {
      setError('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      setError('Enter a valid email');
      return;
    }
    setError('');

    try {
      await axios.post('http://localhost:5000/api/otp/forgot-password', { email });
      alert('OTP sent to your email');
      setStep(2);
    } catch (error) {
      setError('Error sending OTP. Please try again.');
    }
  };

  const resetPassword = async () => {
    const otpCode = otp.join('');
    
    if (otpCode.length !== 6) {
      setError('Enter the complete 6-digit OTP');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setError('');

    try {
      await axios.post('http://localhost:5000/api/otp/reset-password', { email, otp: otpCode, newPassword });
      alert('Password reset successful');
      navigate('/');
    } catch (error) {
      setError('Invalid OTP. Please try again.');
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="container-fluid bg-primary py-5 mb-5" style={{ backgroundImage: 'url(img/traffic-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <h1 className="display-3 text-white animated slideInDown">Forgot Password</h1>
              <div className="bg-white mb-3 mx-auto" style={{ width: 100, height: 3 }} />
              <p className="text-white fs-5 mb-4">Reset your password to regain access to your account</p>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Form */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <div className="bg-primary mb-3 mx-auto" style={{ width: 60, height: 2 }} />
            <h1 className="display-5 mb-5">Reset Your Password</h1>
          </div>
          <div className="row g-4">
            <div className="col-lg-6 col-md-8 mx-auto wow fadeInUp" data-wow-delay="0.3s">
              <div className="service-item border h-100 p-5">
                {error && <p className="text-danger text-center">{error}</p>}
                {step === 1 && (
                  <>
                    <div className="form-floating mb-3">
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <label htmlFor="email">Email address</label>
                    </div>
                    <div className="text-center">
                      <button className="btn btn-primary py-4 px-4" onClick={sendOTP}>
                        Send OTP
                      </button>
                    </div>
                  </>
                )}
                {step === 2 && (
                  <>
                    <div className="text-center mb-4">
                      <h5>Enter OTP</h5>
                    </div>
                    <div className="d-flex justify-content-center gap-2 mb-4">
                      {otp.map((value, index) => (
                        <input
                          key={index}
                          type="text"
                          className="form-control text-center"
                          value={value}
                          onChange={(e) => {
                            handleOtpChange(e.target.value, index);
                            if (e.target.value && index < otp.length - 1) {
                              document.getElementById(`otp-${index + 1}`).focus();
                            }
                          }}
                          maxLength={1}
                          style={{ width: '50px', fontSize: '20px' }}
                          id={`otp-${index}`}
                        />
                      ))}
                    </div>
                    <div className="form-floating mb-4">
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
                    <div className="text-center">
                      <button className="btn btn-primary py-3 px-5" onClick={resetPassword}>
                        Reset Password
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <a href="#" className="btn btn-lg btn-primary btn-lg-square rounded-circle back-to-top"><i className="bi bi-arrow-up" /></a>
    </div>
  );
};

export default ForgotPassword;
