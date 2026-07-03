import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { 
    Container, 
    TextField, 
    Button, 
    Typography, 
    Paper, 
    Alert,
    CircularProgress
} from "@mui/material";
import axios from "axios";
import LogoutButton from "../../Component/LogoutButton";
import UserHeader from "../../Component/UserHeader";

const ScheduleTest = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = location.state || {};
    const [testDate, setTestDate] = useState("");
    const [testTime, setTestTime] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        // Redirect if no user data is present
        if (!user || !user.ll_id) {
            navigate('/Home');
        }
    }, [user, navigate]);

    // Calculate minimum date (tomorrow) and maximum date (3 months from now)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);

    const formatDate = (date) => {
        return date.toISOString().split('T')[0];
    };

    const validateDateTime = () => {
        const selectedDateTime = new Date(`${testDate} ${testTime}`);
        const now = new Date();

        if (selectedDateTime <= now) {
            setError("Please select a future date and time");
            return false;
        }

        // Check if selected time is between 9 AM and 5 PM
        const hours = selectedDateTime.getHours();
        if (hours < 9 || hours >= 17) {
            setError("Please select a time between 9 AM and 5 PM");
            return false;
        }

        return true;
    };

    const handleSubmit = async () => {
        try {
            setError("");
            setSuccess("");

            if (!testDate || !testTime) {
                setError("Please select both date and time");
                return;
            }

            if (!validateDateTime()) {
                return;
            }

            setLoading(true);

            const response = await axios.post("http://localhost:5000/api/scheduleTest", {
                learner_id: user.ll_id,
                test_date: testDate,
                test_time: testTime,
            });

            setSuccess(response.data.message);
            
            // Reset form after successful submission
            setTestDate("");
            setTestTime("");

            // Redirect to dashboard after 2 seconds
            setTimeout(() => {
                navigate('/Home');
            }, 2000);

        } catch (err) {
            setError(err.response?.data?.error || "Failed to schedule test. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <><UserHeader/>
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, mt: 5 }}>
                <Typography variant="h5" gutterBottom>
                    Schedule Driving Test
                </Typography>
                
                <Typography variant="body1" gutterBottom>
                    Name: {user?.name}
                </Typography>
                <Typography variant="body1" sx={{ mb: 3 }}>
                    Learner's License ID: {user?.ll_id}
                </Typography>

                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert severity="success" sx={{ mb: 2 }}>
                        {success}
                    </Alert>
                )}

                <TextField
                    fullWidth
                    type="date"
                    label="Select Date"
                    value={testDate}
                    variant="outlined"
                    margin="normal"
                    InputLabelProps={{ shrink: true }}
                    inputProps={{
                        min: formatDate(tomorrow),
                        max: formatDate(maxDate)
                    }}
                    onChange={(e) => setTestDate(e.target.value)}
                />

                <TextField
                    fullWidth
                    type="time"
                    label="Select Time"
                    value={testTime}
                    variant="outlined"
                    margin="normal"
                    InputLabelProps={{ shrink: true }}
                    inputProps={{
                        step: 3600, // 1 hour steps
                    }}
                    helperText="Available time slots: 9 AM to 5 PM"
                    onChange={(e) => setTestTime(e.target.value)}
                />

                <Button 
                    variant="contained" 
                    color="primary" 
                    fullWidth 
                    sx={{ mt: 2,backgroundColor: '#000000', color: '#ffffff' }}
                    onClick={handleSubmit}
                    disabled={loading}
                >
                    {loading ? <CircularProgress size={24} /> : "Schedule Test"}
                </Button>
                
            </Paper>
            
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

export default ScheduleTest;