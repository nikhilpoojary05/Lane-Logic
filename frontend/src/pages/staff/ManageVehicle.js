


import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Autocomplete, IconButton, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import axios from 'axios';
import AdminNavbar from '../../Component/AdminNavbar';
import StaffNavbar from '../../Component/StaffNavbar';
const ManageVehiclesStaff = () => {
    const [vehicles, setVehicles] = useState([]);
    const [owners, setOwners] = useState([]);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({ 
        owner_id: '', 
        vehicle_number: '', 
        model: '', 
        color: '', 
        chassis_number: '', 
        vehicle_type: '' 
    });
    const [errors, setErrors] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [editVehicleId, setEditVehicleId] = useState(null);

    useEffect(() => {
        fetchVehicles();
        fetchUsers();
    }, []);

    const fetchVehicles = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/vehicles'); 
            setVehicles(response.data);
        } catch (error) {
            console.error('Error fetching vehicles:', error);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/auth/users');
            setOwners(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const handleOpen = () => {
        setIsEditing(false);
        setFormData({ 
            owner_id: '', 
            vehicle_number: '', 
            model: '', 
            color: '', 
            chassis_number: '', 
            vehicle_type: '' 
        });
        setErrors({});
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        let newErrors = {};

        if (!formData.owner_id && !isEditing) newErrors.owner_id = 'Owner is required';
        if (!formData.vehicle_number) newErrors.vehicle_number = 'Vehicle number is required';
        else if (!/^[A-Za-z0-9\s]+$/.test(formData.vehicle_number)) newErrors.vehicle_number = 'Invalid vehicle number';

        if (!formData.model) newErrors.model = 'Model is required';

        if (!formData.vehicle_type) newErrors.vehicle_type = 'Vehicle type is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;

        try {
            if (isEditing) {
                // Log to debug
                console.log("Updating vehicle with ID:", editVehicleId);
                console.log("Update data:", {
                    vehicle_number: formData.vehicle_number,
                    model: formData.model,
                    vehicle_type: formData.vehicle_type,
                    chassis_number: formData.chassis_number,
                    color: formData.color
                });
                
                // Send update request - matching the backend route format
                await axios.put(`http://localhost:5000/api/vehicles/${editVehicleId}`, {
                    vehicle_number: formData.vehicle_number,
                    model: formData.model,
                    vehicle_type: formData.vehicle_type,
                    chassis_number: formData.chassis_number,
                    color: formData.color
                });
            } else {
                // Add new vehicle
                await axios.post('http://localhost:5000/api/vehicles', {
                    owner_id: formData.owner_id,
                    vehicle_number: formData.vehicle_number,
                    model: formData.model,
                    vehicle_type: formData.vehicle_type,
                    chassis_number: formData.chassis_number,
                    color: formData.color
                });
            }
            fetchVehicles();
            handleClose();
        } catch (error) {
            console.error('Error saving vehicle:', error);
            alert('Error saving vehicle: ' + error.message);
        }
    };

    const handleEdit = (vehicle_id) => {
        const vehicle = vehicles.find((v) => v.vehicle_id === vehicle_id);
        if (!vehicle) {
            console.error('Vehicle not found:', vehicle_id);
            return;
        }
        
        console.log("Editing vehicle:", vehicle);
        
        setFormData({ 
            owner_id: vehicle.owner_id || '', 
            vehicle_number: vehicle.vehicle_number || '', 
            model: vehicle.model || '', 
            color: vehicle.color || '', 
            chassis_number: vehicle.chassis_number || '', 
            vehicle_type: vehicle.vehicle_type || '' 
        });
        
        setEditVehicleId(vehicle_id);
        setIsEditing(true);
        setErrors({});
        setOpen(true);
    };

    const handleDelete = async (vehicle_id) => {
        if (window.confirm('Are you sure you want to delete this vehicle?')) {
            try {
                await axios.delete(`http://localhost:5000/api/vehicles/${vehicle_id}`);
                fetchVehicles();
            } catch (error) {
                console.error('Error deleting vehicle:', error);
                alert('Error deleting vehicle: ' + error.message);
            }
        }
    };

    const columns = [
        { field: 'vehicle_id', headerName: 'ID', width: 90 },
        { 
            field: 'owner_id', 
            headerName: 'Owner', 
            width: 150,
            renderCell: (params) => {
                const owner = owners.find((owner) => owner.user_id === params.value);
                return owner ? owner.name : 'Unknown';
            }
        },
        { field: 'vehicle_number', headerName: 'Vehicle Number', width: 150 },
        { field: 'model', headerName: 'Model', width: 150 },
        { field: 'vehicle_type', headerName: 'Vehicle Type', width: 150 },
        { field: 'color', headerName: 'Color', width: 150 },
        { field: 'chassis_number', headerName: 'Chassis Number', width: 150 },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            renderCell: (params) => (
                <>
                    <IconButton onClick={() => handleEdit(params.row.vehicle_id)} color="primary">
                        <Edit />
                    </IconButton>
                    <IconButton onClick={() => handleDelete(params.row.vehicle_id)} color="secondary">
                        <Delete />
                    </IconButton>
                </>
            ),
        },
    ];

    return (
        <div style={{ display: 'flex' }}>
            <StaffNavbar />
            <div style={{ marginLeft: '270px', padding: '20px', width: '100%' }}>
                <h2>Manage Vehicles</h2>
                <Button variant="contained" color="primary" onClick={handleOpen} style={{ marginBottom: '10px' }}>
                    Add Vehicle
                </Button>
                <div style={{ height: 600, width: '100%' }}>
                    <DataGrid 
                        rows={vehicles} 
                        columns={columns} 
                        pageSize={5} 
                        checkboxSelection 
                        getRowId={(row) => row.vehicle_id} 
                    />
                </div>

                <Dialog open={open} onClose={handleClose}>
                    <DialogTitle>{isEditing ? 'Edit Vehicle' : 'Add Vehicle'}</DialogTitle>
                    <DialogContent>
                        {!isEditing && (
                            <Autocomplete
                                fullWidth
                                options={owners}
                                getOptionLabel={(option) => option.name || ''}
                                value={owners.find((owner) => owner.user_id === formData.owner_id) || null}
                                onChange={(event, newValue) => {
                                    handleChange({ target: { name: "owner_id", value: newValue ? newValue.user_id : "" } });
                                }}
                                renderInput={(params) => (
                                    <TextField 
                                        {...params} 
                                        label="Owner" 
                                        margin="dense" 
                                        error={!!errors.owner_id} 
                                        helperText={errors.owner_id}
                                    />
                                )}
                            />
                        )}

                        <TextField
                            margin="dense"
                            label="Vehicle Number"
                            name="vehicle_number"
                            value={formData.vehicle_number}
                            onChange={handleChange}
                            fullWidth
                            required
                            error={!!errors.vehicle_number}
                            helperText={errors.vehicle_number}
                        />

                        <TextField
                            margin="dense"
                            label="Model"
                            name="model"
                            value={formData.model}
                            onChange={handleChange}
                            fullWidth
                            required
                            error={!!errors.model}
                            helperText={errors.model}
                        />

                        <FormControl fullWidth margin="dense" error={!!errors.vehicle_type}>
                            <InputLabel>Vehicle Type</InputLabel>
                            <Select
                                name="vehicle_type"
                                value={formData.vehicle_type}
                                onChange={handleChange}
                                label="Vehicle Type"
                            >
                                <MenuItem value="Two Wheeler">Two Wheeler</MenuItem>
                                <MenuItem value="Four Wheeler">Four Wheeler</MenuItem>
                                <MenuItem value="Heavy Vehicle">Heavy Vehicle</MenuItem>
                            </Select>
                            {errors.vehicle_type && <p style={{ color: 'red', margin: '4px 0 0 14px' }}>{errors.vehicle_type}</p>}
                        </FormControl>

                        <TextField
                            margin="dense"
                            label="Color"
                            name="color"
                            value={formData.color}
                            onChange={handleChange}
                            fullWidth
                        />
                        
                        <TextField
                            margin='dense'
                            label='Chassis Number'
                            name='chassis_number'
                            value={formData.chassis_number}
                            onChange={handleChange}
                            fullWidth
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

export default ManageVehiclesStaff;