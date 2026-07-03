// import React, { useState, useEffect } from "react";
// import { 
//   Container, 
//   Typography, 
//   Button, 
//   Paper, 
//   Box, 
//   CircularProgress 
// } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import LogoutButton from "../../Component/LogoutButton";

// const UserDash = () => {
//   const [user, setUser] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchUserData = async () => {
//         const userId = localStorage.getItem('user_id');
//         console.log("userId from localStorage:", userId);
      
//       if (!userId) {
//         navigate('/login');
//         return;
//       }

//       try {
//         setIsLoading(true);
//         // Fixed: Sending user_id as URL parameter instead of request body for GET request
//         const response = await axios.get(`http://localhost:5000/api/user-details?user_id=${userId}`);
//         setUser(response.data);
//       } catch (error) {
//         setError(error.response?.data?.message || "Error fetching user details");
//         console.error("Error fetching user details:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchUserData();
//   }, [navigate]);

//   const handleApplyLLR = () => {
//     navigate("/apply-llr");
//   };

//   const handleScheduleTest = () => {
//     if (!user?.ll_id) {
//       alert("Please apply for Learner's License first.");
//       return;
//     }
//     navigate("/schedule-test", { state: { user } });
//   };

//   if (isLoading) {
//     return (
//       <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
//         <CircularProgress />
//       </Container>
//     );
//   }

//   if (error) {
//     return (
//       <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
//         <Typography color="error">{error}</Typography>
//       </Container>
//     );
//   }

//   return (
//     <Container maxWidth="md">
//       <Paper elevation={3} sx={{ padding: 4, mt: 5, textAlign: "center" }}>
//         <Typography variant="h4" component="h2" gutterBottom>
//           Welcome, {user?.name || "User"}!
//         </Typography>
//         <Typography variant="body1" sx={{ mt: 2, mb: 4 }}>
//           Your Learner's License ID: {user?.ll_id || "Not Applied"}
//         </Typography>
//         <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
//           <Button
//             variant="contained"
//             color="primary"
//             onClick={handleApplyLLR}
//             disabled={!!user?.ll_id}
//           >
//             Apply for LLR
//           </Button>
//           <Button 
//             variant="contained" 
//             color="secondary" 
//             onClick={handleScheduleTest}
//           >
//             Schedule Driving Test
//           </Button>
//           <LogoutButton />
//         </Box>
//       </Paper>
//     </Container>
//   );
// };

// export default UserDash;

import React, { useState, useEffect } from "react";
import { 
  Container, 
  Typography, 
  Button, 
  Paper, 
  Box, 
  CircularProgress,
  Grid
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import LogoutButton from "../../Component/LogoutButton";

// You would need to create this component based on the first code sample
import UserHeader from "../../Component/UserHeader";

const UserDash = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const userId = localStorage.getItem('user_id');
      console.log("userId from localStorage:", userId);
      
      if (!userId) {
        navigate('/login');
        return;
      }

      try {
        setIsLoading(true);
        const response = await axios.get(`http://localhost:5000/api/user-details?user_id=${userId}`);
        setUser(response.data);
      } catch (error) {
        setError(error.response?.data?.message || "Error fetching user details");
        console.error("Error fetching user details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  const handleApplyLLR = () => {
    navigate("/apply-llr");
  };

  const handleScheduleTest = () => {
    if (!user?.ll_id) {
      alert("Please apply for Learner's License first.");
      return;
    }
    navigate("/schedule-test", { state: { user } });
  };

  if (isLoading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
        <Typography color="error">{error}</Typography>
      </Container>
    );
  }

  return (
    <div>
      <UserHeader />
      
      {/* Welcome Banner */}
      <div className="container-fluid bg-light overflow-hidden my-5 px-lg-0">
        <div className="container about px-lg-0">
          <div className="row g-0 mx-lg-0">
            <div className="col-lg-6 ps-lg-0" style={{ minHeight: 300 }}>
              <div className="position-relative h-100">
                <img 
                  className="position-absolute img-fluid w-100 h-100" 
                  src="img/driving-license.jpg" 
                  style={{ objectFit: 'cover' }} 
                  alt="Driving License" 
                />
              </div>
            </div>
            <div className="col-lg-6 about-text py-5 wow fadeIn" data-wow-delay="0.5s">
              <div className="p-lg-5 pe-lg-0">
                <div className="bg-primary mb-3" style={{ width: 60, height: 2 }} />
                <h1 className="display-5 mb-4">Welcome, {user?.name || "User"}!</h1>
                <p className="mb-4 pb-2">Manage your license applications and driving tests from your personal dashboard.</p>
                <div className="row g-4 mb-4 pb-3">
                  <div className="col-sm-12 wow fadeIn" data-wow-delay="0.1s">
                    <div className="d-flex align-items-center">
                      <div className="btn-square bg-white rounded-circle" style={{ width: 64, height: 64 }}>
                        <img className="img-fluid" src="img/icon/icon-1.png" alt="License Icon" />
                      </div>
                      <div className="ms-4">
                        <p className="fw-medium text-primary mb-0">Your Learner's License ID: {user?.ll_id || "Not Applied"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services/Actions */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center">
            <div className="bg-primary mb-3 mx-auto" style={{ width: 60, height: 2 }} />
            <h1 className="display-5 mb-5">License Services</h1>
          </div>
          <div className="row g-4">
            <div className="col-md-6 wow fadeIn" data-wow-delay="0.1s">
              <div className="service-item border h-100 p-5">
                <div className="btn-square bg-light rounded-circle mb-4" style={{ width: 64, height: 64 }}>
                  <img className="img-fluid" src="img/icon/icon-6.png" alt="LLR Icon" />
                </div>
                <h4 className="mb-3">Apply for Learner's License</h4>
                <p className="mb-4">Start your journey to becoming a licensed driver by applying for a Learner's License.</p>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleApplyLLR}
                  disabled={!!user?.ll_id}
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  {!!user?.ll_id ? "Already Applied" : "Apply for LLR"}
                </Button>
              </div>
            </div>
            <div className="col-md-6 wow fadeIn" data-wow-delay="0.3s">
              <div className="service-item border h-100 p-5">
                <div className="btn-square bg-light rounded-circle mb-4" style={{ width: 64, height: 64 }}>
                  <img className="img-fluid" src="img/icon/icon-8.png" alt="Driving Test Icon" />
                </div>
                <h4 className="mb-3">Schedule Driving Test</h4>
                <p className="mb-4">Ready to demonstrate your driving skills? Schedule your driving test at a convenient time.</p>
                <Button 
                  variant="contained" 
                  color="secondary" 
                  onClick={handleScheduleTest}
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  Schedule Test
                </Button>
              </div>
            </div>
          </div>
          
          {/* Logout Button Row */}
          <div className="row mt-5">
            <div className="col-12 text-center">
              <LogoutButton />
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

export default UserDash;