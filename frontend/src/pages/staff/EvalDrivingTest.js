import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { IconButton, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { Edit } from '@mui/icons-material';
import axios from 'axios';
import { format } from 'date-fns';
import StaffNavbar from '../../Component/StaffNavbar';

const EvalDrivingTest = () => {
    const [drivingTests, setDrivingTests] = useState([]);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        test_id: '',
        rto_officer_id: '',
        score: '',
        status: '',
        remarks: ''
    });
    const [rtoOfficers, setRtoOfficers] = useState([]);

    useEffect(() => {
        fetchDrivingTests();
        fetchRtoOfficers();
    }, []);

    const fetchRtoOfficers = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/auth/users/rto');
            setRtoOfficers(response.data);
        } catch (error) {
            console.error('Error fetching RTO officers:', error);
        }
    };

    const fetchDrivingTests = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/driving_test');
            const testsWithFormattedDates = response.data.map(test => ({
                ...test,
                test_date: format(new Date(test.test_date), 'dd/MM/yyyy'),
                test_time: format(new Date(`2000-01-01 ${test.test_time}`), 'hh:mm a')
            }));
            setDrivingTests(testsWithFormattedDates);
        } catch (error) {
            console.error('Error fetching driving tests:', error);
        }
    };

    const handleClose = () => {
        setOpen(false);
        setFormData({
            test_id: '',
            rto_officer_id: '',
            score: '',
            status: '',
            remarks: ''
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleEdit = (test) => {
        setFormData({
            test_id: test.test_id,
            rto_officer_id: test.rto_officer_id || '',
            score: test.score || '',
            status: test.status || '',
            remarks: test.remarks || ''
        });
        setOpen(true);
    };

    const handleSubmit = async () => {
        try {
            await axios.post('http://localhost:5000/api/updateTestResult', formData);
            await fetchDrivingTests();
            handleClose();
        } catch (error) {
            console.error('Error updating test result:', error);
        }
    };

    const columns = [
        { field: 'test_id', headerName: 'Test ID', width: 100 },
        { field: 'learner_id', headerName: 'Learner ID', width: 120 },
        { field: 'test_date', headerName: 'Test Date', width: 120 },
        { field: 'test_time', headerName: 'Test Time', width: 120 },
        { field: 'status', headerName: 'Status', width: 120 },
        { field: 'score', headerName: 'Score', width: 100 },
        { field: 'remarks', headerName: 'Remarks', width: 150 },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 100,
            renderCell: (params) => (
                <IconButton onClick={() => handleEdit(params.row)} color="primary">
                    <Edit />
                </IconButton>
            ),
        },
    ];

    return (
        <div style={{ display: 'flex' }}>
            <StaffNavbar />
            <div style={{ marginLeft: '270px', padding: '20px', width: 'calc(100% - 270px)' }}>
                <h2>Evaluate Driving Tests</h2>
                
                <div style={{ height: 600, width: '100%' }}>
                    <DataGrid 
                        rows={drivingTests} 
                        columns={columns} 
                        pageSize={10}
                        getRowId={(row) => row.test_id}
                    />
                </div>

                <Dialog open={open} onClose={handleClose}>
                    <DialogTitle>Evaluate Driving Test</DialogTitle>
                    <DialogContent>
                        <TextField
                            margin="dense"
                            name="test_id"
                            label="Test ID"
                            fullWidth
                            value={formData.test_id}
                            disabled
                        />
                        <FormControl fullWidth margin="dense">
                            <InputLabel>RTO Officer</InputLabel>
                            <Select
                                name="rto_officer_id"
                                value={formData.rto_officer_id}
                                onChange={handleChange}
                                label="RTO Officer"
                            >
                                {rtoOfficers.map((officer) => (
                                    <MenuItem key={officer.user_id} value={officer.user_id}>
                                        {officer.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <TextField
                            margin="dense"
                            name="score"
                            label="Score"
                            type="number"
                            fullWidth
                            value={formData.score}
                            onChange={handleChange}
                        />
                        <FormControl fullWidth margin="dense">
                            <InputLabel>Status</InputLabel>
                            <Select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                label="Status"
                            >
                                <MenuItem value="Scheduled">Scheduled</MenuItem>
                                <MenuItem value="Passed">Passed</MenuItem>
                                <MenuItem value="Failed">Failed</MenuItem>
                                <MenuItem value="No Show">No Show</MenuItem>
                            </Select>
                        </FormControl>
                        <TextField
                            margin="dense"
                            name="remarks"
                            label="Remarks"
                            fullWidth
                            multiline
                            rows={4}
                            value={formData.remarks}
                            onChange={handleChange}
                        />
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleClose} color="secondary">
                            Cancel
                        </Button>
                        <Button onClick={handleSubmit} color="primary">
                            Update Result
                        </Button>
                    </DialogActions>
                </Dialog>
            </div>
        </div>
    );
};

export default EvalDrivingTest;