import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // Ensure role is lowercase 'user'
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    let valid = true;
    let newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
      valid = false;
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Invalid email format';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', { 
        name: name.trim(), 
        email: email.trim(), 
        password,
        role
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        navigate('/');
        alert('Registration successful');
      } else {
        setErrors({ general: 'Registration failed' });
      }
    } catch (error) {
      setErrors({ 
        general: `Registration failed: ${error.response?.data?.message || error.message}` 
      });
    }
  };

  return (
    <div>
      <div className="container-xxl py-5">
        <div className="container">
          <div className="container py-5">
              <div className="row justify-content-center">
                <div className="col-lg-10 text-center">
                  <h1 className="display-3 text-black animated slideInDown">Join Us</h1>
                  <div className="bg-white mb-3 mx-auto" style={{ width: 100, height: 3 }} />
                  <p className="text-black fs-5 mb-4">Create an account to manage your traffic activities</p>
                </div>
              </div>
            </div>
          </div>

          <div className="container-xxl py-5">
            <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
              <div className="bg-primary mb-3 mx-auto" style={{ width: 60, height: 2 }} />
              <h1 className="display-5 mb-5">Create Your Account</h1>
            </div>
            <div className="row g-4">
              <div className="col-lg-6 col-md-8 mx-auto wow fadeInUp" data-wow-delay="0.3s">
                <div className="service-item border h-100 p-5">
                  <div className="btn-square bg-light rounded-circle mx-auto mb-4" style={{ width: 64, height: 64 }}>
                    <img className="img-fluid" src="img/icon/icon-3.png" alt="Register Icon" />
                  </div>
                  <div className="form-floating mb-3">
                    <input 
                      type="text" 
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`} 
                      placeholder="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <label>Name</label>
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>

                  <div className="form-floating mb-3">
                    <input 
                      type="email" 
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`} 
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <label>Email address</label>
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="form-floating mb-4">
                    <input 
                      type="password" 
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`} 
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <label>Password</label>
                    {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                  </div>

                  {errors.general && <div className="alert alert-danger text-center">{errors.general}</div>}

                  <div className="text-center">
                    <button className="btn btn-primary py-3 px-5" onClick={handleRegister}>
                      Register
                    </button>
                  </div>

                  <div className="text-center mt-4"></div>
                    <p>
                      Already have an account? 
                      <a href="/" className="text-primary ms-2">Login here</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    
  );
};

export default Register;
