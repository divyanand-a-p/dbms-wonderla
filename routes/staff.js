const express = require('express');
const router = express.Router();
const db = require('../db');

// Get rides assigned to staff
router.get('/rides/:staffId', async (req, res) => {
    try {
        const [rides] = await db.query(`
            SELECT r.*, sr.StaffID 
            FROM Ride r
            JOIN Staff_Ride sr ON r.RideID = sr.RideID
            WHERE sr.StaffID = ?
        `, [req.params.staffId]);

        res.json({ success: true, data: rides });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Get all staff
router.get('/all', async (req, res) => {
    try {
        const [staff] = await db.query(
            'SELECT StaffID, Name, Role, Salary FROM Staff'
        );

        res.json({ success: true, data: staff });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Toggle ride status
router.put('/ride/:rideId/status', async (req, res) => {
    const { isActive } = req.body;

    try {
        await db.query(
            'UPDATE Ride SET IsActive = ? WHERE RideID = ?',
            [isActive, req.params.rideId]
        );

        res.json({ success: true, message: 'Ride status updated' });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Stats
router.get('/stats', async (req, res) => {
    try {
        const [[visitorCount]] = await db.query('SELECT COUNT(*) as count FROM Visitor');
        const [[bookingCount]] = await db.query('SELECT COUNT(*) as count FROM Booking WHERE DATE(BookingDate) = CURDATE()');
        const [[revenue]] = await db.query('SELECT SUM(Amount) as total FROM Payment WHERE DATE(PaymentDate) = CURDATE()');
        const [[rideCount]] = await db.query('SELECT COUNT(*) as count FROM Ride WHERE IsActive = TRUE');

        res.json({
            success: true,
            data: {
                totalVisitors: visitorCount.count,
                todayBookings: bookingCount.count,
                todayRevenue: revenue.total || 0,
                activeRides: rideCount.count
            }
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;