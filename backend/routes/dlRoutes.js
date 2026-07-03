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

// router.get('/driving_license', (req, res) => {
//     const sql = `SELECT dl_id, user_id, issue_date, expiry_date, status FROM Driving_Licenses`;
//     db.query(sql, (err, results) => {
//         if (err) return res.status(500).json({ error: 'Database error', details: err });
//         res.json(results);
//     });
// });

// router.post('/driving_license', (req, res) => {
//     const { user_id, expiry_date, status } = req.body;

//     if (!user_id) {
//         return res.status(400).json({ error: 'User ID is required' });
//     }

//     const sql = `INSERT INTO Driving_Licenses (user_id, expiry_date, status) VALUES (?, ?, ?)`;
//     db.query(sql, [user_id, expiry_date, status], (err, result) => {
//         if (err) return res.status(500).json({ error: 'Database error', details: err });
//         res.json({ message: 'Driving license record added successfully', dlId: result.insertId });
//     });
// });

// router.put('/driving_license/:id', (req, res) => {
//     const { id } = req.params;
//     const { user_id, expiry_date, status } = req.body;

//     if (!user_id) {
//         return res.status(400).json({ error: 'User ID is required' });
//     }

//     const sql = `UPDATE Driving_Licenses SET user_id = ?, expiry_date = ?, status = ? WHERE dl_id = ?`;
//     db.query(sql, [user_id, expiry_date, status, id], (err, result) => {
//         if (err) return res.status(500).json({ error: 'Database error', details: err });
//         if (result.affectedRows === 0) {
//             return res.status(404).json({ error: 'Driving license record not found' });
//         }
//         res.json({ message: 'Driving license record updated successfully' });
//     });
// });

// router.delete('/driving_license/:id', (req, res) => {
//     const { id } = req.params;

//     const sql = `DELETE FROM Driving_Licenses WHERE dl_id = ?`;
//     db.query(sql, [id], (err, result) => {
//         if (err) return res.status(500).json({ error: 'Database error', details: err });
//         if (result.affectedRows === 0) {
//             return res.status(404).json({ error: 'Driving license record not found' });
//         }
//         res.json({ message: 'Driving license record deleted successfully' });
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

router.get('/driving_license', (req, res) => {
    const sql = `SELECT dl_id, user_id, driving_license_no, contact_no, state, llr_no, issue_date, expiry_date, status FROM driving_licenses`;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error', details: err });
        res.json(results);
    });
});

router.post('/driving_license', (req, res) => {
    const { user_id, driving_license_no, contact_no, state, llr_no, expiry_date, status } = req.body;

    if (!user_id || !driving_license_no || !contact_no || !state || !llr_no) {
        return res.status(400).json({ error: 'All required fields must be provided' });
    }

    const sql = `INSERT INTO driving_licenses (user_id, driving_license_no, contact_no, state, llr_no, expiry_date, status) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    db.query(sql, [user_id, driving_license_no, contact_no, state, llr_no, expiry_date, status], (err, result) => {
        if (err) return res.status(500).json({ error: 'Database error', details: err });
        res.json({ message: 'Driving license record added successfully', dlId: result.insertId });
    });
});

router.put('/driving_license/:id', (req, res) => {
    const { id } = req.params;
    const { user_id, driving_license_no, contact_no, state, llr_no, expiry_date, status } = req.body;

    if (!user_id || !driving_license_no || !contact_no || !state || !llr_no) {
        return res.status(400).json({ error: 'All required fields must be provided' });
    }

    const sql = `UPDATE driving_licenses SET user_id = ?, driving_license_no = ?, contact_no = ?, state = ?, llr_no = ?, expiry_date = ?, status = ? WHERE dl_id = ?`;
    db.query(sql, [user_id, driving_license_no, contact_no, state, llr_no, expiry_date, status, id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Database error', details: err });
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Driving license record not found' });
        }
        res.json({ message: 'Driving license record updated successfully' });
    });
});

router.delete('/driving_license/:id', (req, res) => {
    const { id } = req.params;

    const sql = `DELETE FROM driving_licenses WHERE dl_id = ?`;
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Database error', details: err });
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Driving license record not found' });
        }
        res.json({ message: 'Driving license record deleted successfully' });
    });
});

router.get('/llr/:value', async (req, res) => {
    const { value } = req.params;
    try {
        const sql = `SELECT * FROM learning_licenses WHERE llr_no = ?`;
        const [results] = await db.promise().query(sql, [value]);
        if (results.length === 0) {
            return res.status(404).json({ error: 'LLR record not found' });
        }
        res.json(results[0]);
    } catch (err) {
        res.status(500).json({ error: 'Database error', details: err });
    }
});

router.post('/driving_license', async (req, res) => {
    const { user_id, driving_license_no, contact_no, state, expiry_date, status } = req.body;

    if (!user_id || !driving_license_no || !contact_no || !state) {
        return res.status(400).json({ error: 'All required fields must be provided' });
    }

    try {
        const sqlLearning = `SELECT * FROM learning_licenses WHERE user_id = ?`;
        const [learningResults] = await db.promise().query(sqlLearning, [user_id]);
        if (learningResults.length === 0) {
            return res.status(404).json({ error: 'Learning license record not found' });
        }

        const llr_no = learningResults[0].llr_no;

        const sql = `INSERT INTO driving_licenses (user_id, driving_license_no, contact_no, state, llr_no, expiry_date, status) VALUES (?, ?, ?, ?, ?, ?, ?)`;
        db.query(sql, [user_id, driving_license_no, contact_no, state, llr_no, expiry_date, status], (err, result) => {
            if (err) return res.status(500).json({ error: 'Database error', details: err });
            res.json({ message: 'Driving license record added successfully', dlId: result.insertId });
        });
    } catch (err) {
        res.status(500).json({ error: 'Database error', details: err });
    }
});

module.exports = router;
