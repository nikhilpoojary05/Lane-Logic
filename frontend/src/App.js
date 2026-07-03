import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Login from './pages/Login';

import AdminDash from './pages/admin/AdminDash';
import Settings from './pages/admin/Settings';
import ProtectedRoute from './Component/ProtectedRoute';

import ManageUsers from './pages/admin/ManageUser';
import ManageLLR from './pages/admin/ManageLLR';
import ManageVehicles from './pages/admin/ManageVehicle';
import ManageVehiclesStaff from './pages/staff/ManageVehicle';
import ManageDL from './pages/admin/ManageDL';

import StaffDash from './pages/staff/StaffDash';


import UserDash from './pages/user/UserDash';
import ScheduleTest from './pages/user/ScheduleTest';
import ApplyLLR from './pages/user/ApplyLLR';
import EvalDrivingTest from './pages/staff/EvalDrivingTest';
import SettingsStaff from './pages/staff/SettingsStaff';

import UserHeader from './Component/UserHeader';
import Home from './pages/user/Home';
import About from './pages/user/About';
import Services from './pages/user/Services';
import ChangePassword from './pages/user/ChangePassword';
import LogoutButton from './Component/LogoutButton';


function App() {
    const userRole = 'admin';
    const isAuthenticated = true; 

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/Register" element={<Register />} />
                <Route path="/Forgot-Password" element={<ForgotPassword />} />

                <Route path="/admin/manage-user" element={<ManageUsers />} />
                <Route path="/admin/manage-llr" element={<ManageLLR />} />
                <Route path="/admin/manage-vehicle" element={<ManageVehicles />} />
                <Route path="/admin/manage-dl" element={<ManageDL />} />

                <Route path="/StaffDash" element={<StaffDash />} />
                <Route path="/staff/manage-vehicle" element={<ManageVehiclesStaff />} />
                <Route path="/staff/eval-driving-test" element={<EvalDrivingTest />} />
                <Route path="/staff/settings" element={<SettingsStaff />} />

                <Route path="/UserDash" element={<UserDash />} />
                <Route path="/schedule-test" element={<ScheduleTest />} />
                <Route path="/apply-llr" element={<ApplyLLR />} />

                <Route path="/UserHeader" element={<UserHeader />} />
                <Route path="/Home" element={<Home />} />
                <Route path="/About" element={<About />} />
                <Route path="/Services" element={<Services />} />
                <Route path="/ChangePassword" element={<ChangePassword />} />
                <Route path="/LogoutButton" element={<LogoutButton />} />
              
                <Route
                    path="/AdminDash"
                    element={
                        <ProtectedRoute allowedRoles={['admin']} userRole={userRole} isAuthenticated={isAuthenticated}>
                            <AdminDash />
                        </ProtectedRoute>
                    }
                />
    
                <Route
                    path="/admin/settings"
                    element={
                        <ProtectedRoute allowedRoles={['admin']} userRole={userRole} isAuthenticated={isAuthenticated}>
                            <Settings />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
