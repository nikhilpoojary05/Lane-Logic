// const express = require('express');
// const db = require('../db'); // Ensure db.js is properly configured for database connection
// const router = express.Router();
// const multer = require('multer');
// const path = require('path');

// // Set up storage for image uploads
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, './uploads'); // Define the folder for uploaded files
//     },
//     filename: (req, file, cb) => {
//         cb(null, Date.now() + path.extname(file.originalname)); // Give the file a unique name
//     },
// });

// const upload = multer({ storage: storage });

// router.get('/learner_license', (req, res) => {
//     const sql = `SELECT ll_id, user_id, application_date, status FROM Learner_Licenses`;
//     db.query(sql, (err, results) => {
//         if (err) return res.status(500).json({ error: 'Database error', details: err });
//         res.json(results);
//     });
// });

// // router.post('/learner_license', (req, res) => {
// //     const { user_id, status } = req.body;

// //     if (!user_id) {
// //         return res.status(400).json({ error: 'User ID is required' });
// //     }

// //     const sql = `INSERT INTO Learner_Licenses (user_id, status) VALUES (?, ?)`;
// //     db.query(sql, [user_id, status], (err, result) => {
// //         if (err) return res.status(500).json({ error: 'Database error', details: err });
// //         res.json({ message: 'Learner license record added successfully', llId: result.insertId });
// //     });
// // });

// router.post('/learner_license', (req, res) => {
//     console.log('Received Body:', req.body); // Debugging

//     const { user_id, status } = req.body;

//     if (!user_id) {
//         return res.status(400).json({ error: 'User ID is required' });
//     }

//     const sql = `INSERT INTO Learner_Licenses (user_id, status) VALUES (?, ?)`;
//     db.query(sql, [user_id, status], (err, result) => {
//         if (err) return res.status(500).json({ error: 'Database error', details: err });
//         res.json({ message: 'Learner license record added successfully', llId: result.insertId });
//     });
// });


// router.put('/learner_license/:id', (req, res) => {
//     const { id } = req.params;
//     const { user_id, status } = req.body;

//     if (!user_id) {
//         return res.status(400).json({ error: 'User ID is required' });
//     }

//     const sql = `UPDATE Learner_Licenses SET user_id = ?, status = ? WHERE ll_id = ?`;
//     db.query(sql, [user_id, status, id], (err, result) => {
//         if (err) return res.status(500).json({ error: 'Database error', details: err });
//         if (result.affectedRows === 0) {
//             return res.status(404).json({ error: 'Learner license record not found' });
//         }
//         res.json({ message: 'Learner license record updated successfully' });
//     });
// });

// router.delete('/learner_license/:id', (req, res) => {
//     const { id } = req.params;

//     const sql = `DELETE FROM Learner_Licenses WHERE ll_id = ?`;
//     db.query(sql, [id], (err, result) => {
//         if (err) return res.status(500).json({ error: 'Database error', details: err });
//         if (result.affectedRows === 0) {
//             return res.status(404).json({ error: 'Learner license record not found' });
//         }
//         res.json({ message: 'Learner license record deleted successfully' });
//     });
// });

// module.exports = router;



const express = require('express');
const db = require('../db'); // Ensure db.js is properly configured for database connection
const router = express.Router();
const multer = require('multer');
const path = require('path');

// Set up storage for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads'); // Define the folder for uploaded files
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Give the file a unique name
    },
});

const upload = multer({ storage: storage });

router.get('/learner_license', (req, res) => {
    const sql = `SELECT ll_id, user_id, application_date, status, LLR_no, LLR_issue_date, LLR_expiry_date, RTO_name, State, Email FROM learner_licenses`;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error', details: err });
        res.json(results);
        
    });
});

router.post('/learner_license', (req, res) => {
    console.log('Received Body:', req.body); // Debugging

    const { user_id, status, LLR_no, LLR_issue_date, LLR_expiry_date, RTO_name, State, Email } = req.body;

    if (!user_id || !LLR_no || !LLR_issue_date || !LLR_expiry_date || !RTO_name || !State || !Email) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    // Convert from DD/MM/YYYY to YYYY-MM-DD for MySQL
    const formatDateForMySQL = (dateStr) => {
        if (!dateStr) return null;
        // Split the DD/MM/YYYY format
        const parts = dateStr.split('/');
        if (parts.length !== 3) return null;
        // Rearrange to YYYY-MM-DD
        const day = parts[0].padStart(2, '0');
        const month = parts[1].padStart(2, '0');
        return `${parts[2]}-${month}-${day}`;
    };

    const formattedIssueDate = formatDateForMySQL(LLR_issue_date);
    const formattedExpiryDate = formatDateForMySQL(LLR_expiry_date);

    // Check if date conversion was successful
    if (!formattedIssueDate || !formattedExpiryDate) {
        return res.status(400).json({ error: 'Invalid date format. Use DD/MM/YYYY format.' });
    }

    const sql = `INSERT INTO learner_licenses (user_id, status, LLR_no, LLR_issue_date, LLR_expiry_date, RTO_name, State, Email) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    
    console.log('Executing SQL:', sql);
    console.log('With Values:', [user_id, status, LLR_no, formattedIssueDate, formattedExpiryDate, RTO_name, State, Email]);

    db.query(sql, [user_id, status, LLR_no, formattedIssueDate, formattedExpiryDate, RTO_name, State, Email], (err, result) => {
        if (err) return res.status(500).json({ error: 'Database error', details: err });
        res.json({ message: 'Learner license record added successfully', llId: result.insertId });
    });
});

router.put('/learner_license/:id', (req, res) => {
    const { id } = req.params;
    const { user_id, status, LLR_no, LLR_issue_date, LLR_expiry_date, RTO_name, State, Email } = req.body;

    if (!user_id || !LLR_no || !LLR_issue_date || !LLR_expiry_date || !RTO_name || !State || !Email) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    // Convert from DD/MM/YYYY to YYYY-MM-DD for MySQL
    const formatDateForMySQL = (dateStr) => {
        if (!dateStr) return null;
        // Split the DD/MM/YYYY format
        const parts = dateStr.split('/');
        if (parts.length !== 3) return null;
        // Rearrange to YYYY-MM-DD
        const day = parts[0].padStart(2, '0');
        const month = parts[1].padStart(2, '0');
        return `${parts[2]}-${month}-${day}`;
    };

    const formattedIssueDate = formatDateForMySQL(LLR_issue_date);
    const formattedExpiryDate = formatDateForMySQL(LLR_expiry_date);

    // Check if date conversion was successful
    if (!formattedIssueDate || !formattedExpiryDate) {
        return res.status(400).json({ error: 'Invalid date format. Use DD/MM/YYYY format.' });
    }

    const sql = `UPDATE learner_licenses SET user_id = ?, status = ?, LLR_no = ?, LLR_issue_date = ?, LLR_expiry_date = ?, RTO_name = ?, State = ?, Email = ? WHERE ll_id = ?`;
    
    console.log('Update values:', [user_id, status, LLR_no, formattedIssueDate, formattedExpiryDate, RTO_name, State, Email, id]);
    
    db.query(sql, [user_id, status, LLR_no, formattedIssueDate, formattedExpiryDate, RTO_name, State, Email, id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Database error', details: err });
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Learner license record not found' });
        }
        res.json({ message: 'Learner license record updated successfully' });
    });
});


router.delete('/learner_license/:id', (req, res) => {
    const { id } = req.params;

    const sql = `DELETE FROM learner_licenses WHERE ll_id = ?`;
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Database error', details: err });
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Learner license record not found' });
        }
        res.json({ message: 'Learner license record deleted successfully' });
    });
});

module.exports = router;
