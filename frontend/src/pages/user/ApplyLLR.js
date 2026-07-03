import React, { useState, useEffect } from 'react';
import { Button, TextField, FormControl, InputLabel, Select, MenuItem, Container, Typography } from '@mui/material';
import axios from 'axios';
import { format, addMonths } from 'date-fns';
import UserHeader from "../../Component/UserHeader";

const ApplyLLR = () => {
    const [users, setUsers] = useState([]);
    const [username, setUsername] = useState('');
    
    // Calculate today's date and 6 months later
    const today = new Date();
    const sixMonthsLater = addMonths(today, 6);
    
    // Format dates for input fields (YYYY-MM-DD)
    const formattedToday = format(today, 'yyyy-MM-dd');
    const formattedExpiryDate = format(sixMonthsLater, 'yyyy-MM-dd');
    
    const [formData, setFormData] = useState({ 
        user_id: '', 
        username: '',
        status: 'Pending', 
        LLR_no: `KA${Math.floor(1000 + Math.random() * 9000)}`, 
        LLR_issue_date: formattedToday, 
        LLR_expiry_date: formattedExpiryDate, 
        RTO_name: '', 
        State: '', 
        Email: '' 
    });

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/auth/users');
                setUsers(response.data);
                
                // Set user_id from localStorage
                const storedUserId = localStorage.getItem('user_id');
                if (storedUserId) {
                    setFormData(prev => ({ 
                        ...prev, 
                        user_id: storedUserId,
                        LLR_no: `KA${Math.floor(1000 + Math.random() * 9000)}`,
                        LLR_issue_date: formattedToday,
                        LLR_expiry_date: formattedExpiryDate
                    }));
                    
                    // Find and set username based on user_id
                    const user = response.data.find(user => user.user_id.toString() === storedUserId.toString());
                    if (user) {
                        setUsername(user.name);
                        setFormData(prev => ({ ...prev, username: user.name }));
                    }
                }
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };
        
        fetchUsers();
    }, []);
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Ensure we have valid date objects first, then format them
        let submissionData = { ...formData };
        
        try {
            // Create proper Date objects from the stored date strings in formData
            const issueDate = new Date(formData.LLR_issue_date);
            const expiryDate = new Date(formData.LLR_expiry_date);
            
            // Format dates to dd/MM/yyyy format for submission
            submissionData = {
                ...formData,
                LLR_issue_date: format(issueDate, 'dd/MM/yyyy'),
                LLR_expiry_date: format(expiryDate, 'dd/MM/yyyy')
            };
        } catch (error) {
            console.error('Error formatting dates:', error);
            alert('Invalid date format. Please check the dates.');
            return;
        }
        
        console.log('Submitting Data:', submissionData);

        if (!submissionData.user_id) {
            alert('User ID is missing!');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/learner_license', submissionData);
            alert('LLR application submitted successfully!');
            window.location.href = '/Home';
        } catch (error) {
            console.error('Error submitting LLR application:', error);
            alert('Error submitting application. Please try again.');
        }
    };

    return (
        <>
         <UserHeader />
        <Container maxWidth="sm">
            <Typography variant="h4" gutterBottom>Apply for Learner License (LLR)</Typography>
            <form onSubmit={handleSubmit}>
                <FormControl fullWidth margin="normal">
                    <TextField
                        label="User ID"
                        name="user_id"
                        value={formData.user_id}
                        disabled
                    />
                </FormControl>
                <FormControl fullWidth margin="normal">
                    <TextField
                        label="Username"
                        name="username"
                        value={username}
                        disabled
                    />
                </FormControl>
                <FormControl fullWidth margin="normal">
                    <InputLabel>Status</InputLabel>
                    <Select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        displayEmpty
                        disabled
                    >
                        <MenuItem value="Pending">Pending</MenuItem>
                    </Select>
                </FormControl>
                <TextField
                    margin="dense"
                    name="LLR_no"
                    label="LLR Number"
                    type="text"
                    fullWidth
                    value={formData.LLR_no}
                    onChange={handleChange}
                    disabled
                />
                <TextField
                    margin="dense"
                    name="LLR_issue_date"
                    label="LLR Issue Date"
                    type="date"
                    fullWidth
                    value={formData.LLR_issue_date}
                    onChange={handleChange}
                    disabled
                    helperText="Today's date (auto-filled)"
                    InputLabelProps={{ shrink: true }}
                />
                <TextField
                    margin="dense"
                    name="LLR_expiry_date"
                    label="LLR Expiry Date"
                    type="date"
                    fullWidth
                    value={formData.LLR_expiry_date}
                    onChange={handleChange}
                    disabled
                    helperText="6 months validity from issue date (auto-filled)"
                    InputLabelProps={{ shrink: true }}
                />
                <TextField
                    margin="dense"
                    name="RTO_name"
                    label="RTO Name"
                    type="text"
                    fullWidth
                    value={formData.RTO_name}
                    onChange={handleChange}
                    required
                />
                <TextField
                    margin="dense"
                    name="State"
                    label="State"
                    type="text"
                    fullWidth
                    value={formData.State}
                    onChange={handleChange}
                    required
                />
                <TextField
                    margin="dense"
                    name="Email"
                    label="Email"
                    type="email"
                    fullWidth
                    value={formData.Email}
                    onChange={handleChange}
                    required
                />
                <Button 
                    type="submit" 
                    variant="contained" 
                    color="primary" 
                    fullWidth
                    style={{ marginTop: '20px', marginBottom: '20px', background
                    : '#000000'
                     }}
                >
                    Apply
                </Button>
            </form>
        </Container>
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
  </>
    );
};

export default ApplyLLR;