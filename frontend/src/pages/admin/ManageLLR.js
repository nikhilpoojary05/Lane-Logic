import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { IconButton, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import { Edit, Delete, Check, Close } from '@mui/icons-material';
import axios from 'axios';
import AdminNavbar from '../../Component/AdminNavbar';
import { format, parse } from 'date-fns';

const ManageLLR = () => {
    const [llrApplications, setLlrApplications] = useState([]);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({ user_id: '', status: '', LLR_no: '', LLR_issue_date: '', LLR_expiry_date: '', RTO_name: '', State: '', Email: '' });
    const [isEditing, setIsEditing] = useState(false);
    const [editLlrId, setEditLlrId] = useState(null);
    const [users, setUsers] = useState([]);
    const [errors, setErrors] = useState({ user_id: '', status: '', LLR_no: '', LLR_issue_date: '', LLR_expiry_date: '', RTO_name: '', State: '', Email: '' });
    const [touched, setTouched] = useState({ user_id: false, status: false, LLR_no: false, LLR_issue_date: false, LLR_expiry_date: false, RTO_name: false, State: false, Email: false });

    const validateForm = () => {
        let valid = true;
        let newErrors = { user_id: '', status: '', LLR_no: '', LLR_issue_date: '', LLR_expiry_date: '', RTO_name: '', State: '', Email: '' };
        
        if (!formData.user_id) {
            newErrors.user_id = 'User is required';
            valid = false;
        }
        if (!formData.status) {
            newErrors.status = 'Status is required';
            valid = false;
        }
        if (!formData.LLR_no) {
            newErrors.LLR_no = 'LLR number is required';
            valid = false;
        }
        if (!formData.LLR_issue_date) {
            newErrors.LLR_issue_date = 'LLR issue date is required';
            valid = false;
        }
        if (!formData.LLR_expiry_date) {
            newErrors.LLR_expiry_date = 'LLR expiry date is required';
            valid = false;
        }
        if (!formData.RTO_name) {
            newErrors.RTO_name = 'RTO name is required';
            valid = false;
        }
        if (!formData.State) {
            newErrors.State = 'State is required';
            valid = false;
        }
        if (!formData.Email) {
            newErrors.Email = 'Email is required';
            valid = false;
        }
        
        setErrors(newErrors);
        return valid;
    };

const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    try {
      
        if (dateString instanceof Date) {
            return format(dateString, 'yyyy-MM-dd');
        }
        
        
        let parsedDate;
        try {
            // Try parsing as dd/MM/yyyy
            parsedDate = parse(dateString, 'dd/MM/yyyy', new Date());
        } catch (e) {
            // If that fails, try parsing as a standard date string
            parsedDate = new Date(dateString);
        }
        
        // Check if date is valid
        if (isNaN(parsedDate.getTime())) {
            console.error('Invalid date:', dateString);
            return '';
        }
        
        // Format it to YYYY-MM-DD for the date input
        return format(parsedDate, 'yyyy-MM-dd');
    } catch (error) {
        console.error('Error formatting date:', error, dateString);
        return '';
    }
};

    useEffect(() => {
        const fetchData = async () => {
            try {
                const usersResponse = await axios.get('http://localhost:5000/api/auth/users');
                setUsers(usersResponse.data);
                
                const llrResponse = await axios.get('http://localhost:5000/api/learner_license');
                const applicationsWithFormattedDates = llrResponse.data.map(app => ({
                    ...app,
                    username: usersResponse.data.find(user => user.user_id === app.user_id)?.name || 'Unknown',
                    application_date: app.application_date ? format(new Date(app.application_date), 'dd/MM/yyyy') : 'N/A',
                    displayLLR_issue_date: app.LLR_issue_date ? format(new Date(app.LLR_issue_date), 'dd/MM/yyyy') : '',
                    displayLLR_expiry_date: app.LLR_expiry_date ? format(new Date(app.LLR_expiry_date), 'dd/MM/yyyy') : '',
                    // Store original date format for form editing
                    LLR_issue_date: app.LLR_issue_date || '',
                    LLR_expiry_date: app.LLR_expiry_date || ''
                }));

                setLlrApplications(applicationsWithFormattedDates);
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

    const fetchLlrApplications = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/learner_license');
            const usersResponse = await axios.get('http://localhost:5000/api/auth/users');
            const applicationsWithFormattedDates = response.data.map(app => ({
                ...app,
                username: usersResponse.data.find(user => user.user_id === app.user_id)?.name || 'Unknown',
                application_date: app.application_date ? format(new Date(app.application_date), 'dd/MM/yyyy') : 'N/A',
                displayLLR_issue_date: app.LLR_issue_date ? format(new Date(app.LLR_issue_date), 'dd/MM/yyyy') : '',
                displayLLR_expiry_date: app.LLR_expiry_date ? format(new Date(app.LLR_expiry_date), 'dd/MM/yyyy') : '',
                // Store original date format for form editing
                LLR_issue_date: app.LLR_issue_date || '',
                LLR_expiry_date: app.LLR_expiry_date || ''
            }));
            setLlrApplications(applicationsWithFormattedDates);
        } catch (error) {
            console.error('Error fetching LLR applications:', error);
        }
    };

    const handleOpen = () => {
        setIsEditing(false);
        setFormData({ user_id: '', status: '', LLR_no: `KA${Math.floor(1000 + Math.random() * 9000)}`, LLR_issue_date: '', LLR_expiry_date: '', RTO_name: '', State: '', Email: '' });
        setErrors({ user_id: '', status: '', LLR_no: '', LLR_issue_date: '', LLR_expiry_date: '', RTO_name: '', State: '', Email: '' });
        setTouched({ user_id: false, status: false, LLR_no: false, LLR_issue_date: false, LLR_expiry_date: false, RTO_name: false, State: false, Email: false });
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value || prev[name] }))
        
        // Validate field on change
        let newErrors = { ...errors };
        if (name === 'user_id' && !value) {
            newErrors.user_id = 'User is required';
        } else if (name === 'user_id') {
            newErrors.user_id = '';
        }
        
        if (name === 'status' && !value) {
            newErrors.status = 'Status is required';
        } else if (name === 'status') {
            newErrors.status = '';
        }

        if (name === 'LLR_no' && !value) {
            newErrors.LLR_no = 'LLR number is required';
        } else if (name === 'LLR_no') {
            newErrors.LLR_no = '';
        }

        if (name === 'LLR_issue_date' && !value) {
            newErrors.LLR_issue_date = 'LLR issue date is required';
        } else if (name === 'LLR_issue_date') {
            newErrors.LLR_issue_date = '';
        }

        if (name === 'LLR_expiry_date' && !value) {
            newErrors.LLR_expiry_date = 'LLR expiry date is required';
        } else if (name === 'LLR_expiry_date') {
            newErrors.LLR_expiry_date = '';
        }

        if (name === 'RTO_name' && !value) {
            newErrors.RTO_name = 'RTO name is required';
        } else if (name === 'RTO_name') {
            newErrors.RTO_name = '';
        }

        if (name === 'State' && !value) {
            newErrors.State = 'State is required';
        } else if (name === 'State') {
            newErrors.State = '';
        }

        if (name === 'Email' && !value) {
            newErrors.Email = 'Email is required';
        } else if (name === 'Email') {
            newErrors.Email = '';
        }
        
        setErrors(newErrors);
    };

    const handleBlur = (field) => {
        setTouched({ ...touched, [field]: true });
        
        // Validate the field on blur
        let newErrors = { ...errors };
        if (field === 'user_id' && !formData.user_id) {
            newErrors.user_id = 'User is required';
        }
        
        if (field === 'status' && !formData.status) {
            newErrors.status = 'Status is required';
        }

        if (field === 'LLR_no' && !formData.LLR_no) {
            newErrors.LLR_no = 'LLR number is required';
        }

        if (field === 'LLR_issue_date' && !formData.LLR_issue_date) {
            newErrors.LLR_issue_date = 'LLR issue date is required';
        }

        if (field === 'LLR_expiry_date' && !formData.LLR_expiry_date) {
            newErrors.LLR_expiry_date = 'LLR expiry date is required';
        }

        if (field === 'RTO_name' && !formData.RTO_name) {
            newErrors.RTO_name = 'RTO name is required';
        }

        if (field === 'State' && !formData.State) {
            newErrors.State = 'State is required';
        }

        if (field === 'Email' && !formData.Email) {
            newErrors.Email = 'Email is required';
        }
        
        setErrors(newErrors);
    };

    const handleSubmit = async () => {
        // Mark all fields as touched
        setTouched({ user_id: true, status: true, LLR_no: true, LLR_issue_date: true, LLR_expiry_date: true, RTO_name: true, State: true, Email: true });
        
        if (!validateForm()) return;
        
        try {
            // Format dates to dd/MM/yyyy before sending to API
            const formattedData = {
                ...formData,
                LLR_issue_date: formData.LLR_issue_date ? format(new Date(formData.LLR_issue_date), 'dd/MM/yyyy') : '',
                LLR_expiry_date: formData.LLR_expiry_date ? format(new Date(formData.LLR_expiry_date), 'dd/MM/yyyy') : ''
            };
            
            console.log('Submitting data:', formattedData);
            
            if (isEditing) {
                await axios.put(`http://localhost:5000/api/learner_license/${editLlrId}`, formattedData);
            } else {
                await axios.post('http://localhost:5000/api/learner_license', formattedData);
            }
            fetchLlrApplications();
            handleClose();
        } catch (error) {
            console.error('Error saving LLR application:', error);
        }
    };

    const handleEdit = (llr_id) => {
        const application = llrApplications.find((a) => a.ll_id === llr_id);
        
        // Format dates for the date input (YYYY-MM-DD)
        const formattedApplication = {
            ...application,
            // Try using both the display version and original version
            LLR_issue_date: application.LLR_issue_date ? 
                formatDateForInput(application.LLR_issue_date) : 
                formatDateForInput(application.displayLLR_issue_date),
            LLR_expiry_date: application.LLR_expiry_date ? 
                formatDateForInput(application.LLR_expiry_date) : 
                formatDateForInput(application.displayLLR_expiry_date)
        };
        
        console.log('Editing application:', application);
        console.log('Formatted for form:', formattedApplication);
        
        setFormData(formattedApplication);
        setEditLlrId(llr_id);
        setIsEditing(true);
        setErrors({ user_id: '', status: '', LLR_no: '', LLR_issue_date: '', LLR_expiry_date: '', RTO_name: '', State: '', Email: '' });
        setTouched({ user_id: false, status: false, LLR_no: false, LLR_issue_date: false, LLR_expiry_date: false, RTO_name: false, State: false, Email: false });
        setOpen(true);
    };

    const handleDelete = async (llr_id) => {
        try {
            await axios.delete(`http://localhost:5000/api/learner_license/${llr_id}`);
            fetchLlrApplications();
        } catch (error) {
            console.error('Error deleting LLR application:', error);
        }
    };

    const columns = [
        { field: 'll_id', headerName: 'ID', width: 60 },
        { field: 'username', headerName: 'User', width: 120 },
        { field: 'status', headerName: 'Status', width: 100 },
        { field: 'application_date', headerName: 'Application Date', width: 130 },
        { field: 'LLR_no', headerName: 'LLR Number', width: 150 },
        { field: 'displayLLR_issue_date', headerName: 'LLR Issue Date', width: 130 },
        { field: 'displayLLR_expiry_date', headerName: 'LLR Expiry Date', width: 130 },
        { field: 'RTO_name', headerName: 'RTO Name', width: 105 },
        { field: 'State', headerName: 'State', width: 110 },
        { field: 'Email', headerName: 'Email', width: 180 },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 100,
            renderCell: (params) => (
                <>
                    <IconButton onClick={() => handleEdit(params.row.ll_id)} color="primary">
                        <Edit />
                    </IconButton>
                    <IconButton onClick={() => handleDelete(params.row.ll_id)} color="secondary">
                        <Delete />
                    </IconButton>
                </>
            ),
        },
    ];

    return (
        <div style={{ display: 'flex', backgroundColor: '#f0f8ff' }}>
            <AdminNavbar />
            <div style={{ marginLeft: '270px', padding: '20px', width: '85%' }}>
                <h2>Manage LLR Applications</h2>
                <Button variant="contained" color="primary" onClick={handleOpen} style={{ marginBottom: '10px' }}>
                    Add Application
                </Button>
                <div style={{ height: 400, width: '85%',marginLeft:'40px' }}>
                    <DataGrid rows={llrApplications} columns={columns} pageSize={5} checkboxSelection getRowId={(row) => row.ll_id || row.LLR_no} />
                </div>

                <Dialog open={open} onClose={handleClose}>
                    <DialogTitle>{isEditing ? 'Edit Application' : 'Add Application'}</DialogTitle>
                    <DialogContent>
                        <FormControl 
                            fullWidth 
                            margin="dense" 
                            error={touched.user_id && Boolean(errors.user_id)}
                        >
                            <InputLabel>Username</InputLabel>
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
                        <FormControl 
                            fullWidth 
                            margin="dense" 
                            error={touched.status && Boolean(errors.status)}
                        >
                            <InputLabel>Status</InputLabel>
                            <Select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                onBlur={() => handleBlur('status')}
                                displayEmpty
                            >
                                <MenuItem value="Pending">Pending</MenuItem>
                                <MenuItem value="Approved">Approved</MenuItem>
                                <MenuItem value="Rejected">Rejected</MenuItem>
                            </Select>
                            {touched.status && errors.status && (
                                <FormHelperText>{errors.status}</FormHelperText>
                            )}
                        </FormControl>
                        <TextField
                            margin="dense"
                            name="LLR_no"
                            label="LLR Number"
                            type="text"
                            fullWidth
                            value={formData.LLR_no}
                            onChange={handleChange}
                            onBlur={() => handleBlur('LLR_no')}
                            error={touched.LLR_no && Boolean(errors.LLR_no)}
                            helperText={touched.LLR_no && errors.LLR_no}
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
                            onBlur={() => handleBlur('LLR_issue_date')}
                            error={touched.LLR_issue_date && Boolean(errors.LLR_issue_date)}
                            helperText={touched.LLR_issue_date && errors.LLR_issue_date}
                            InputLabelProps={{
                                shrink: true,
                            }}
                        />
                        <TextField
                            margin="dense"
                            name="LLR_expiry_date"
                            label="LLR Expiry Date"
                            type="date"
                            fullWidth
                            value={formData.LLR_expiry_date}
                            onChange={handleChange}
                            onBlur={() => handleBlur('LLR_expiry_date')}
                            error={touched.LLR_expiry_date && Boolean(errors.LLR_expiry_date)}
                            helperText={touched.LLR_expiry_date && errors.LLR_expiry_date}
                            InputLabelProps={{
                                shrink: true,
                            }}
                        />
                        <TextField
                            margin="dense"
                            name="RTO_name"
                            label="RTO Name"
                            type="text"
                            fullWidth
                            value={formData.RTO_name}
                            onChange={handleChange}
                            onBlur={() => handleBlur('RTO_name')}
                            error={touched.RTO_name && Boolean(errors.RTO_name)}
                            helperText={touched.RTO_name && errors.RTO_name}
                        />
                        <TextField
                            margin="dense"
                            name="State"
                            label="State"
                            type="text"
                            fullWidth
                            value={formData.State}
                            onChange={handleChange}
                            onBlur={() => handleBlur('State')}
                            error={touched.State && Boolean(errors.State)}
                            helperText={touched.State && errors.State}
                        />
                        <TextField
                            margin="dense"
                            name="Email"
                            label="Email"
                            type="email"
                            fullWidth
                            value={formData.Email}
                            onChange={handleChange}
                            onBlur={() => handleBlur('Email')}
                            error={touched.Email && Boolean(errors.Email)}
                            helperText={touched.Email && errors.Email}
                        />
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

export default ManageLLR;