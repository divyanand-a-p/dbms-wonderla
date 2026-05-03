const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Visitor Login
router.post('/visitor-login', async (req, res) => {
    const { phone } = req.body;
    try {
        const [rows] = await db.query('SELECT * FROM Visitor WHERE Phone = ?', [phone]);
        if (rows.length === 0) {
            return res.json({ success: false, message: 'No visitor found with this phone number.' });
        }
        req.session.user = { role: 'visitor', data: rows[0] };
        res.json({ success: true, redirect: '/pages/visitor-dashboard.html', user: rows[0] });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Staff Login
router.post('/staff-login', async (req, res) => {
    const { staffId } = req.body;
    try {
        const [rows] = await db.query('SELECT * FROM Staff WHERE StaffID = ?', [staffId]);
        if (rows.length === 0) {
            return res.json({ success: false, message: 'Invalid Staff ID.' });
        }
        req.session.user = { role: 'staff', data: rows[0] };
        res.json({ success: true, redirect: '/pages/staff-dashboard.html', user: rows[0] });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Logout
router.post('/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true });
});

// Check session
router.get('/session', (req, res) => {
    if (req.session.user) {
        res.json({ loggedIn: true, user: req.session.user });
    } else {
        res.json({ loggedIn: false });
    }
});

module.exports = router;
