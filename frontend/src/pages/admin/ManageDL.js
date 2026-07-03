import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { IconButton, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormHelperText, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import axios from 'axios';
import AdminNavbar from '../../Component/AdminNavbar';
import { format } from 'date-fns';

const ManageDL = () => {
    const [dlApplications, setDlApplications] = useState([]);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({ 
        user_id: '', 
        contact_no: '', 
        state: '', 
        llr_no: '', 
        expiry_date: '', 
        status: 'Active' 
    });
    const [isEditing, setIsEditing] = useState(false);
    const [editDlId, setEditDlId] = useState(null);
    const [users, setUsers] = useState([]);
    const [errors, setErrors] = useState({ 
        user_id: '', 
        contact_no: '', 
        state: '', 
        llr_no: '', 
        expiry_date: '', 
        status: '' 
    });
    const [touched, setTouched] = useState({ 
        user_id: false, 
        contact_no: false, 
        state: false, 
        llr_no: false, 
        expiry_date: false, 
        status: false 
    });

    const validateForm = () => {
        let valid = true;
        let newErrors = { 
            user_id: '', 
            contact_no: '', 
            state: '', 
            llr_no: '', 
            expiry_date: '', 
            status: '' 
        };
        
        if (!formData.user_id) {
            newErrors.user_id = 'User is required';
            valid = false;
        }
        if (!formData.contact_no) {
            newErrors.contact_no = 'Contact Number is required';
            valid = false;
        }
        if (!formData.state) {
            newErrors.state = 'State is required';
            valid = false;
        }
        if (!formData.llr_no) {
            newErrors.llr_no = 'LLR Number is required';
            valid = false;
        }
        if (!formData.expiry_date) {
            newErrors.expiry_date = 'Expiry Date is required';
            valid = false;
        }
        if (!formData.status) {
            newErrors.status = 'Status is required';
            valid = false;
        }
        
        setErrors(newErrors);
        return valid;
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const usersResponse = await axios.get('http://localhost:5000/api/auth/users');
                setUsers(usersResponse.data);
                
                const dlResponse = await axios.get('http://localhost:5000/api/driving_license');
                const applicationsWithFormattedDates = dlResponse.data.map(app => ({
                    ...app,
                    username: usersResponse.data.find(user => user.user_id === app.user_id)?.name || 'Unknown',
                    issue_date: app.issue_date ? format(new Date(app.issue_date), 'dd/MM/yyyy') : 'N/A',
                    expiry_date: app.expiry_date ? format(new Date(app.expiry_date), 'dd/MM/yyyy') : 'N/A'
                }));

                setDlApplications(applicationsWithFormattedDates);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/auth/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const fetchDlApplications = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/driving_license');
            const applicationsWithFormattedDates = response.data.map(app => ({
                ...app,
                username: users.find(user => user.user_id === app.user_id)?.name || 'Unknown',
                issue_date: app.issue_date ? format(new Date(app.issue_date), 'dd/MM/yyyy') : 'N/A',
                expiry_date: app.expiry_date ? format(new Date(app.expiry_date), 'dd/MM/yyyy') : 'N/A'
            }));
            setDlApplications(applicationsWithFormattedDates);
        } catch (error) {
            console.error('Error fetching DL applications:', error);
        }
    };

    const handleOpen = () => {
        setIsEditing(false);
        setFormData({ 
            user_id: '', 
            contact_no: '', 
            state: '', 
            llr_no: '', 
            expiry_date: '', 
            status: 'Active' 
        });
        setTouched({
            user_id: false,
            contact_no: false,
            state: false,
            llr_no: false,
            expiry_date: false,
            status: false
        });
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        let newErrors = { ...errors };
        if (name === 'user_id' && !value) {
            newErrors.user_id = 'User is required';
        } else if (name === 'user_id') {
            newErrors.user_id = '';
        }
        
        if (name === 'contact_no' && !value) {
            newErrors.contact_no = 'Contact Number is required';
        } else if (name === 'contact_no') {
            newErrors.contact_no = '';
        }
        
        if (name === 'state' && !value) {
            newErrors.state = 'State is required';
        } else if (name === 'state') {
            newErrors.state = '';
        }
        
        if (name === 'llr_no' && !value) {
            newErrors.llr_no = 'LLR Number is required';
        } else if (name === 'llr_no') {
            newErrors.llr_no = '';
        }
        
        if (name === 'expiry_date' && !value) {
            newErrors.expiry_date = 'Expiry Date is required';
        } else if (name === 'expiry_date') {
            newErrors.expiry_date = '';
        }

        if (name === 'status' && !value) {
            newErrors.status = 'Status is required';
        } else if (name === 'status') {
            newErrors.status = '';
        }
        
        setErrors(newErrors);
    };

    const handleBlur = (field) => {
        setTouched({ ...touched, [field]: true });
        
        let newErrors = { ...errors };
        if (field === 'user_id' && !formData.user_id) {
            newErrors.user_id = 'User is required';
        }
        
        if (field === 'contact_no' && !formData.contact_no) {
            newErrors.contact_no = 'Contact Number is required';
        }
        
        if (field === 'state' && !formData.state) {
            newErrors.state = 'State is required';
        }
        
        if (field === 'llr_no' && !formData.llr_no) {
            newErrors.llr_no = 'LLR Number is required';
        }
        
        if (field === 'expiry_date' && !formData.expiry_date) {
            newErrors.expiry_date = 'Expiry Date is required';
        }
        
        if (field === 'status' && !formData.status) {
            newErrors.status = 'Status is required';
        }
        
        setErrors(newErrors);
    };

    const generateDrivingLicenseNo = () => {
        const randomDigits = Math.floor(Math.random() * 10 ** 13).toString().padStart(13, '0');
        return `KA${randomDigits}`;
    };

    const handleSubmit = async () => {
        setTouched({ 
            user_id: true, 
            contact_no: true, 
            state: true, 
            llr_no: true, 
            expiry_date: true, 
            status: true 
        });
        
        if (!validateForm()) return;
        
        try {
            if (isEditing) {
                await axios.put(`http://localhost:5000/api/driving_license/${editDlId}`, formData);
            } else {
                const newFormData = { 
                    ...formData, 
                    driving_license_no: generateDrivingLicenseNo() 
                };
                await axios.post('http://localhost:5000/api/driving_license', newFormData);
            }
            fetchDlApplications();
            handleClose();
        } catch (error) {
            console.error('Error saving DL application:', error);
        }
    };

    const handleEdit = (dl_id) => {
        const application = dlApplications.find((a) => a.dl_id === dl_id);
        setFormData({
            user_id: application.user_id,
            driving_license_no: application.driving_license_no,
            contact_no: application.contact_no,
            state: application.state,
            llr_no: application.llr_no,
            expiry_date: application.expiry_date,
            status: application.status
        });
        setEditDlId(dl_id);
        setIsEditing(true);
        setOpen(true);
    };

    const handleDelete = async (dl_id) => {
        try {
            await axios.delete(`http://localhost:5000/api/driving_license/${dl_id}`);
            fetchDlApplications();
        } catch (error) {
            console.error('Error deleting DL application:', error);
        }
    };

    const columns = [
        { field: 'dl_id', headerName: 'ID', width: 70 },
        { field: 'username', headerName: 'User', width: 130 },
        { field: 'driving_license_no', headerName: 'License Number', width: 180 },
        { field: 'contact_no', headerName: 'Contact', width: 120 },
        { field: 'state', headerName: 'State', width: 100 },
        { field: 'llr_no', headerName: 'LLR Number', width: 130 },
        { field: 'status', headerName: 'Status', width: 100 },
        { field: 'issue_date', headerName: 'Issue Date', width: 120 },
        { field: 'expiry_date', headerName: 'Expiry Date', width: 120 },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 120,
            renderCell: (params) => (
                <>
                    <IconButton onClick={() => handleEdit(params.row.dl_id)} color="primary">
                        <Edit />
                    </IconButton>
                    <IconButton onClick={() => handleDelete(params.row.dl_id)} color="secondary">
                        <Delete />
                    </IconButton>
                </>
            ),
        },
    ];

    return (
        <div style={{ display: 'flex', backgroundColor: '#f0f8ff' }}>
            <AdminNavbar />
            <div style={{ marginLeft: '270px', padding: '20px', width: '100%' }}>
                <h2>Manage Driving Licenses</h2>
                <Button variant="contained" color="primary" onClick={handleOpen} style={{ marginBottom: '10px' }}>
                    Add Driving License
                </Button>
                <div style={{ height: 400, width: '100%' }}>
                    <DataGrid 
                        rows={dlApplications} 
                        columns={columns} 
                        pageSize={5} 
                        rowsPerPageOptions={[5, 10, 20]} 
                        checkboxSelection 
                        getRowId={(row) => row.dl_id} 
                    />
                </div>

                <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
                    <DialogTitle>{isEditing ? 'Edit Driving License' : 'Add Driving License'}</DialogTitle>
                    <DialogContent>
                        <FormControl fullWidth margin="dense" error={touched.user_id && Boolean(errors.user_id)}>
                            <InputLabel>User</InputLabel>
                            <Select
                                name="user_id"
                                value={formData.user_id}
                                onChange={handleChange}
                                onBlur={() => handleBlur('user_id')}
                                disabled={isEditing}
                            >
                                {users.map((user) => (
                                    <MenuItem key={user.user_id} value={user.user_id}>
                                        {user.name}
                                    </MenuItem>
                                ))}
                            </Select>
                            {touched.user_id && errors.user_id && (
                                <FormHelperText>{errors.user_id}</FormHelperText>
                            )}
                        </FormControl>
                        
                        <TextField
                            margin="dense"
                            name="contact_no"
                            label="Contact Number"
                            fullWidth
                            required
                            error={touched.contact_no && Boolean(errors.contact_no)}
                            helperText={touched.contact_no && errors.contact_no}
                            value={formData.contact_no || ''}
                            onChange={handleChange}
                            onBlur={() => handleBlur('contact_no')}
                        />
                        
                        <TextField
                            margin="dense"
                            name="state"
                            label="State"
                            fullWidth
                            required
                            error={touched.state && Boolean(errors.state)}
                            helperText={touched.state && errors.state}
                            value={formData.state || ''}
                            onChange={handleChange}
                            onBlur={() => handleBlur('state')}
                        />
                        
                        <TextField
                            margin="dense"
                            name="llr_no"
                            label="LLR Number"
                            fullWidth
                            required
                            error={touched.llr_no && Boolean(errors.llr_no)}
                            helperText={touched.llr_no && errors.llr_no}
                            value={formData.llr_no || ''}
                            onChange={handleChange}
                            onBlur={() => handleBlur('llr_no')}
                        />
                        
                        <TextField
                            margin="dense"
                            name="expiry_date"
                            label="Expiry Date"
                            type="date"
                            fullWidth
                            required
                            error={touched.expiry_date && Boolean(errors.expiry_date)}
                            helperText={touched.expiry_date && errors.expiry_date}
                            InputLabelProps={{
                                shrink: true,
                            }}
                            value={formData.expiry_date || ''}
                            onChange={handleChange}
                            onBlur={() => handleBlur('expiry_date')}
                        />
                        
                        <FormControl fullWidth margin="dense" required error={touched.status && Boolean(errors.status)}>
                            <InputLabel>Status</InputLabel>
                            <Select
                                name="status"
                                value={formData.status || 'Active'}
                                onChange={handleChange}
                                onBlur={() => handleBlur('status')}
                            >
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Expired">Expired</MenuItem>
                                <MenuItem value="Revoked">Revoked</MenuItem>
                            </Select>
                            {touched.status && errors.status && (
                                <FormHelperText>{errors.status}</FormHelperText>
                            )}
                        </FormControl>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleClose} color="secondary">
                            Cancel
                        </Button>
                        <Button onClick={handleSubmit} color="primary">
                            {isEditing ? 'Update' : 'Add'}
                        </Button>
                    </DialogActions>
                </Dialog>
            </div>
        </div>
    );
};

export default ManageDL;