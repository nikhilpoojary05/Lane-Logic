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

router.post('/scheduleTest', async (req, res) => {
    const { learner_id, test_date, test_time } = req.body;

    const query = `INSERT INTO driving_test (learner_id, test_date, test_time, status) VALUES (?, ?, ?, 'Scheduled')`;

    db.query(query, [learner_id, test_date, test_time], (err, result) => {
        if (err) return res.status(500).send({ error: err.message });
        res.send({ message: 'Test scheduled successfully!' });
    });
});

router.get('/driving_test', async (req, res) => {
    const query = `SELECT * FROM driving_test`;
    db.query(query, (err, result) => {
        if (err) return res.status(500).send({ error: err.message });
        res.send(result);
    });
});

router.get("/user-details", (req, res) => {
    const { user_id } = req.query;  // Changed from req.body to req.query
  
    if (!user_id) {
      return res.status(400).json({ message: "User ID is required" });
    }
  
    const query = `
      SELECT u.name, u.email, ll.ll_id 
      FROM users u 
      LEFT JOIN learner_licenses ll ON u.user_id = ll.user_id 
      WHERE u.user_id = ?
    `;
  
    db.query(query, [user_id], (err, result) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      if (result.length === 0) return res.status(404).json({ message: "User not found" });
  
      res.json(result[0]); // Send user details with LLR ID (if available)
    });
});
  

router.post('/updateTestResult', async (req, res) => {
    const { test_id, rto_officer_id, score, status, remarks } = req.body;
    const query = `UPDATE driving_test SET rto_officer_id=?, score=?, status=?, remarks=? WHERE test_id=?`;

    db.query(query, [rto_officer_id, score, status, remarks, test_id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ message: 'Test result updated successfully!' });
    });
});

router.get('/getTestResults/:learner_id', async (req, res) => {
    const query = `SELECT * FROM driving_test WHERE learner_id = ?`;
    db.query(query, [req.params.learner_id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send(result);
    });
});


module.exports = router;