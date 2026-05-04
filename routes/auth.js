const express = require('express');
const router = express.Router();
const db = require('../db');

// =======================
// VISITOR LOGIN
// =======================
router.post('/visitor-login', async (req, res) => {
    const { phone } = req.body;

    if (!phone) {
        return res.json({
            success: false,
            message: 'Phone number is required'
        });
    }

    try {
        const [rows] = await db.query(
            'SELECT * FROM Visitor WHERE Phone = ?',
            [phone]
        );

        if (rows.length === 0) {
            return res.json({
                success: false,
                message: 'No visitor found with this phone number'
            });
        }

        // Save session
        req.session.user = {
            role: 'visitor',
            data: rows[0]
        };

        res.json({
            success: true,
            redirect: '/visitor-dashboard.html', // ✅ CORRECT
            user: rows[0]
        });

    } catch (err) {
        console.error('Visitor Login Error:', err);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});


// =======================
// STAFF LOGIN
// =======================
router.post('/staff-login', async (req, res) => {
    const { staffId } = req.body;

    if (!staffId) {
        return res.json({
            success: false,
            message: 'Staff ID is required'
        });
    }

    try {
        const [rows] = await db.query(
            'SELECT * FROM Staff WHERE StaffID = ?',
            [staffId]
        );

        if (rows.length === 0) {
            return res.json({
                success: false,
                message: 'Invalid Staff ID'
            });
        }

        // Save session
        req.session.user = {
            role: 'staff',
            data: rows[0]
        };

        res.json({
            success: true,
            redirect: '/staff-dashboard.html', // ✅ CORRECT
            user: rows[0]
        });

    } catch (err) {
        console.error('Staff Login Error:', err);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});


// =======================
// LOGOUT
// =======================
router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Logout failed'
            });
        }

        res.json({ success: true });
    });
});


// =======================
// SESSION CHECK
// =======================
router.get('/session', (req, res) => {
    if (req.session.user) {
        return res.json({
            loggedIn: true,
            user: req.session.user
        });
    }

    res.json({ loggedIn: false });
});

module.exports = router;