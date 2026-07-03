const express = require('express');
const db = require('../db');
const router = express.Router();

// Register
router.post('/register', (req, res) => {
  const { name, email, password, role } = req.body;
  const sql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, email, password, role], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send('Registration successful');
  });
});

// Login
// router.post('/login', (req, res) => {
//   const { email, password } = req.body;
//   const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';
//   db.query(sql, [email, password], (err, result) => {
//     if (err) return res.status(500).send(err);
//     if (result.length > 0) {
//       res.json({ success: true, role: result[0].role });
//     } else {
//       res.status(401).send('Invalid credentials');
//     }
//   });
// });

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';
  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length > 0) {
      res.json({ 
        success: true, 
        role: result[0].role,
        user_id: result[0].user_id  // Add this line
      });
    } else {
      res.status(401).send('Invalid credentials');
    }
  });
});

// Change Password for Admin
router.post('/change-password', (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const sql = 'SELECT * FROM users WHERE role = "Admin"';
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send('Error occurred');

    const user = result[0]; // Assuming there's only one admin user
    if (user) {
      if (user.password === currentPassword) {
        const updateSql = 'UPDATE users SET password = ? WHERE user_id = ?';
        db.query(updateSql, [newPassword, user.user_id], (err) => {
          if (err) return res.status(500).send('Failed to update password');
          res.json({ success: true });
        });
      } else {
        res.status(401).send('Incorrect current password');
      }
    } else {
      res.status(404).send('User not found');
    }
  });
});

// Change Password for User
router.post('/change-password-user', (req, res) => {
  const { user_id, currentPassword, newPassword } = req.body;

  const sql = 'SELECT * FROM users WHERE user_id = ?';
  db.query(sql, [user_id], (err, result) => {
    if (err) return res.status(500).send('Error occurred');

    if (result.length > 0) {
      const user = result[0]; 
      if (user.password === currentPassword) {
        const updateSql = 'UPDATE users SET password = ? WHERE user_id = ?';
        db.query(updateSql, [newPassword, user_id], (err) => {
          if (err) return res.status(500).send('Failed to update password');
          res.json({ success: true, message: 'Password updated successfully' });
        });
      } else {
        res.status(401).send('Incorrect current password');
      }
    } else {
      res.status(404).send('User not found');
    }
  });
});

router.post('/change-password-staff', (req, res) => {
  const { user_id, currentPassword, newPassword } = req.body;

  const sql = 'SELECT * FROM users WHERE user_id = ?';
  db.query(sql, [user_id], (err, result) => {
    if (err) return res.status(500).send('Error occurred');

    if (result.length > 0) {
      const user = result[0]; 
      if (user.password === currentPassword) {
        const updateSql = 'UPDATE users SET password = ? WHERE user_id = ?';
        db.query(updateSql, [newPassword, user_id], (err) => {
          if (err) return res.status(500).send('Failed to update password');
          res.json({ success: true, message: 'Password updated successfully' });
        });
      } else {
        res.status(401).send('Incorrect current password');
      }
    } else {
      res.status(404).send('User not found');
    }
  });
});


// Get Users
router.get('/users', (req, res) => {
  const sql = 'SELECT user_id, name, email, role FROM users';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});
// Get Police Users
router.get('/users/police', (req, res) => {
  const sql = 'SELECT user_id, name, email, role FROM users WHERE role = "Police"';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

router.get('/users/rto', (req, res) => {
  const sql = 'SELECT user_id, name, email, role FROM users WHERE role = "Staff"';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Delete User
router.delete('/users/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM users WHERE user_id = ?';
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).send(err);
    res.send('User deleted successfully');
  });
});

// Update User
router.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const { name, email, role } = req.body;
  const sql = 'UPDATE users SET name = ?, email = ?, role = ? WHERE user_id = ?';
  db.query(sql, [name, email, role, id], (err) => {
    if (err) return res.status(500).send(err);
    res.send('User updated successfully');
  });
});

module.exports = router;
