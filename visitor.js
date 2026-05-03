const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all rides
router.get('/rides', async (req, res) => {
    try {
        const [rides] = await db.query('SELECT * FROM Ride WHERE IsActive = TRUE');
        res.json({ success: true, data: rides });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Get ticket types
router.get('/tickets', async (req, res) => {
    try {
        const [tickets] = await db.query('SELECT * FROM Ticket WHERE Date = CURDATE()');
        // If no tickets for today, return all ticket types with today's date
        if (tickets.length === 0) {
            const types = [
                { TicketID: 1, TicketType: 'Standard', Price: 799.00, Date: new Date().toISOString().split('T')[0] },
                { TicketID: 2, TicketType: 'Premium', Price: 1299.00, Date: new Date().toISOString().split('T')[0] },
                { TicketID: 3, TicketType: 'VIP', Price: 1999.00, Date: new Date().toISOString().split('T')[0] }
            ];
            return res.json({ success: true, data: types });
        }
        res.json({ success: true, data: tickets });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Book a ticket
router.post('/book', async (req, res) => {
    const { visitorId, ticketType, paymentMode, selectedRides } = req.body;
    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();

        // Determine price
        const priceMap = { Standard: 799.00, Premium: 1299.00, VIP: 1999.00 };
        const price = priceMap[ticketType] || 799.00;

        // Create Ticket
        const [ticketResult] = await conn.query(
            'INSERT INTO Ticket (TicketType, Price, Date) VALUES (?, ?, CURDATE())',
            [ticketType, price]
        );
        const ticketId = ticketResult.insertId;

        // Create Booking
        const [bookingResult] = await conn.query(
            'INSERT INTO Booking (VisitorID, TicketID, BookingDate) VALUES (?, ?, NOW())',
            [visitorId, ticketId]
        );
        const bookingId = bookingResult.insertId;

        // Add rides to Ticket_Ride
        if (selectedRides && selectedRides.length > 0) {
            for (const rideId of selectedRides) {
                await conn.query(
                    'INSERT INTO Ticket_Ride (TicketID, RideID) VALUES (?, ?)',
                    [ticketId, rideId]
                );
            }
        }

        // Create Payment
        await conn.query(
            'INSERT INTO Payment (BookingID, VisitorID, Amount, PaymentMode) VALUES (?, ?, ?, ?)',
            [bookingId, visitorId, price, paymentMode]
        );

        await conn.commit();
        res.json({ success: true, bookingId, ticketId, message: 'Booking confirmed!' });
    } catch (err) {
        await conn.rollback();
        res.status(500).json({ success: false, message: 'Booking failed: ' + err.message });
    } finally {
        conn.release();
    }
});

// Get visitor booking history
router.get('/bookings/:visitorId', async (req, res) => {
    try {
        const [bookings] = await db.query(`
            SELECT b.BookingID, b.BookingDate, t.TicketType, t.Price, t.Date as VisitDate,
                   p.PaymentMode, p.Amount
            FROM Booking b
            JOIN Ticket t ON b.TicketID = t.TicketID
            LEFT JOIN Payment p ON p.BookingID = b.BookingID
            WHERE b.VisitorID = ?
            ORDER BY b.BookingDate DESC
        `, [req.params.visitorId]);
        res.json({ success: true, data: bookings });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
