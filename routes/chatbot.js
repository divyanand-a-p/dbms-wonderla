const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.json({
            success: false,
            reply: "Please type something 😊"
        });
    }

    const msg = message.toLowerCase();

    let reply = "Sorry, I didn't understand that 🤔. Try asking about rides, prices, timings, or booking!";

    // 🎡 TIMINGS
    if (msg.includes('timing') || msg.includes('time') || msg.includes('open')) {
        reply = "🕒 Wonderla is open from 11:00 AM to 6:00 PM.";
    }

    // 🎟️ BOOKING
    else if (msg.includes('book') || msg.includes('ticket')) {
        reply = "🎟️ To book tickets:\n1. Go to 'Book Tickets'\n2. Select ticket type\n3. Choose rides\n4. Pay and confirm!";
    }

    // 🎢 RIDES
    else if (msg.includes('ride')) {
        reply = "🎢 We have thrill, water, kids & family rides! Check the 'Explore Rides' section.";
    }

    // 💰 PRICE
    else if (msg.includes('price') || msg.includes('cost')) {
        reply = "💰 Ticket Prices:\nStandard: ₹799\nPremium: ₹1299\nVIP: ₹1999";
    }

    // 👋 GREETING
    else if (msg.includes('hi') || msg.includes('hello')) {
        reply = "👋 Hey there! Welcome to Wonderla! How can I help you?";
    }

    // 📍 LOCATION
    else if (msg.includes('location') || msg.includes('where')) {
        reply = "📍 Wonderla is located in Bangalore, Kochi & Hyderabad.";
    }

    // 🍔 FOOD
    else if (msg.includes('food') || msg.includes('restaurant')) {
        reply = "🍔 Yes! We have multiple food courts inside the park.";
    }

    res.json({
        success: true,
        reply
    });
});

module.exports = router;