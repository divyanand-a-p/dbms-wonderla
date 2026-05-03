const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Rule-based chatbot responses
const getBotResponse = async (message) => {
    const msg = message.toLowerCase().trim();

    // Greetings
    if (msg.match(/^(hi|hello|hey|hola|namaste|good morning|good afternoon|good evening)/)) {
        return `🎢 Hey there! Welcome to **Wonderla Park**! I'm WonderBot, your park assistant!\n\nI can help you with:\n• 🎡 Available rides\n• 🎟️ Ticket prices\n• 📅 How to book\n• 💳 Payment info\n• ⏰ Park timings\n\nWhat would you like to know?`;
    }

    // Rides
    if (msg.includes('ride') || msg.includes('attraction')) {
        try {
            const [rides] = await db.query('SELECT RideName, RideType, Duration FROM Ride WHERE IsActive = TRUE');
            const thrill = rides.filter(r => r.RideType === 'Thrill').map(r => r.RideName).join(', ');
            const water = rides.filter(r => r.RideType === 'Water').map(r => r.RideName).join(', ');
            const kids = rides.filter(r => r.RideType === 'Kids').map(r => r.RideName).join(', ');
            const family = rides.filter(r => r.RideType === 'Family').map(r => r.RideName).join(', ');
            return `🎢 **Available Rides at Wonderla:**\n\n🔥 **Thrill Rides:** ${thrill || 'None available'}\n💧 **Water Rides:** ${water || 'None available'}\n👶 **Kids Rides:** ${kids || 'None available'}\n👨‍👩‍👧 **Family Rides:** ${family || 'None available'}\n\nAll rides are included in your ticket!`;
        } catch {
            return `🎢 **Our Rides Include:**\n\n🔥 Thrill: Recoil, Maverick, Dragon Ride\n💧 Water: Wave Racer, Splash Mania, Aqua Loop\n👶 Kids: Kiddie Coaster, Carousel\n👨‍👩‍👧 Family: Bumper Cars, Sky Wheel`;
        }
    }

    // Ticket prices
    if (msg.includes('price') || msg.includes('ticket') || msg.includes('cost') || msg.includes('fee') || msg.includes('charge')) {
        return `🎟️ **Ticket Prices:**\n\n| Type | Price | Perks |\n|------|-------|-------|\n| **Standard** | ₹799 | All basic rides |\n| **Premium** | ₹1,299 | All rides + locker |\n| **VIP** | ₹1,999 | All rides + fast pass + lunch |\n\nChildren below 3 years enter **FREE**! 🎉`;
    }

    // Booking
    if (msg.includes('book') || msg.includes('how to') || msg.includes('purchase') || msg.includes('buy')) {
        return `📅 **How to Book Your Visit:**\n\n1️⃣ **Login** with your phone number\n2️⃣ Click **"Book Tickets"** on your dashboard\n3️⃣ Choose your **ticket type** (Standard/Premium/VIP)\n4️⃣ Select your **preferred rides**\n5️⃣ Choose **payment method** & confirm\n\nYour booking confirmation will be shown instantly! 🎊`;
    }

    // Payment
    if (msg.includes('payment') || msg.includes('pay') || msg.includes('upi') || msg.includes('card') || msg.includes('cash')) {
        return `💳 **Payment Options:**\n\n✅ **Cash** - At the counter\n✅ **Credit/Debit Card** - Visa, Mastercard, RuPay\n✅ **UPI** - GPay, PhonePe, Paytm\n✅ **Net Banking** - All major banks\n\nAll transactions are **secure & encrypted** 🔒`;
    }

    // Timings
    if (msg.includes('time') || msg.includes('timing') || msg.includes('open') || msg.includes('close') || msg.includes('hours') || msg.includes('when')) {
        return `⏰ **Park Timings:**\n\n🌅 **Opening:** 11:00 AM\n🌙 **Closing:** 6:00 PM\n📅 **Days:** All days of the week\n\n*Last entry is at 4:00 PM*\n\nWe're open **365 days a year** (except on maintenance days) 🎡`;
    }

    // Location
    if (msg.includes('location') || msg.includes('address') || msg.includes('where') || msg.includes('reach') || msg.includes('direction')) {
        return `📍 **Wonderla Locations:**\n\n🏙️ **Bengaluru:** Mysore Road, Bidadi\n🏙️ **Kochi:** Pallikkara, NH-17\n🏙️ **Hyderabad:** Ranga Reddy District\n\n🚗 Well-connected by road & special shuttle buses from the city center.`;
    }

    // Safety
    if (msg.includes('safe') || msg.includes('safety') || msg.includes('height') || msg.includes('age') || msg.includes('restriction')) {
        return `⚠️ **Safety & Restrictions:**\n\n📏 Minimum height for thrill rides: **120 cm**\n🤰 Pregnant women: Advised to skip thrill/water rides\n❤️ Heart patients: Consult before riding\n👶 Kids under 12: Must be accompanied by adults\n\nAll rides undergo **daily safety inspections** by certified technicians ✅`;
    }

    // Food
    if (msg.includes('food') || msg.includes('eat') || msg.includes('restaurant') || msg.includes('lunch') || msg.includes('drink')) {
        return `🍔 **Dining at Wonderla:**\n\n🍽️ Multiple food courts inside the park\n🍕 Options: Indian, Continental, Fast Food\n🧃 Beverages & snacks available throughout\n\n*VIP tickets include a complimentary lunch buffet* 🥘\n\nOutside food is **not permitted** inside the park.`;
    }

    // Parking
    if (msg.includes('park') && (msg.includes('car') || msg.includes('vehicle') || msg.includes('bike') || msg.includes('parking'))) {
        return `🚗 **Parking Information:**\n\n🅿️ Ample parking space available\n🚗 Cars: ₹100 per day\n🏍️ Two-wheelers: ₹50 per day\n🚌 Buses: ₹200 per day\n\nParking is **safe & monitored** 24/7 🔐`;
    }

    // Offers / Discount
    if (msg.includes('offer') || msg.includes('discount') || msg.includes('coupon') || msg.includes('deal') || msg.includes('promo')) {
        return `🎉 **Current Offers:**\n\n👨‍👩‍👧 **Family Pack (4 tickets):** 15% off\n🎂 **Birthday Special:** Complimentary cake & discount\n🏫 **School Groups (20+):** 20% off\n💳 **HDFC/SBI Card:** Extra 10% off on Standard & Premium\n\nCheck our website for seasonal offers! 🌟`;
    }

    // Staff queries
    if (msg.includes('staff') || msg.includes('employee') || msg.includes('contact') || msg.includes('help') || msg.includes('support')) {
        return `👋 **Need Help?**\n\nOur staff is always ready to assist you!\n\n📞 **Helpline:** 1800-XXX-XXXX (Toll Free)\n📧 **Email:** support@wonderla.com\n🗺️ **Help Desks** are located at every zone entrance\n\nYou can also visit the **Information Center** near the main gate. 😊`;
    }

    // Goodbye
    if (msg.match(/(bye|goodbye|see you|thank|thanks|ok|okay|great)/)) {
        return `😊 Thank you for visiting **Wonderla**!\n\nHave a thrilling day ahead! 🎢🌊\n\nCome back anytime if you have more questions. See you at the park! 🎡✨`;
    }

    // Default fallback
    return `🤔 I'm not sure about that, but I can help you with:\n\n• 🎢 **Rides** - Type "show rides"\n• 🎟️ **Prices** - Type "ticket prices"\n• 📅 **Booking** - Type "how to book"\n• ⏰ **Timings** - Type "park timings"\n• 📍 **Location** - Type "park location"\n• 🍔 **Food** - Type "food options"\n\nOr call us at **1800-XXX-XXXX** 😊`;
};

router.post('/message', async (req, res) => {
    const { message } = req.body;
    if (!message) return res.json({ success: false, message: 'No message provided' });

    try {
        // Try OpenAI if API key is available
        if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
            const fetch = require('node-fetch');
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: 'gpt-3.5-turbo',
                    messages: [
                        {
                            role: 'system',
                            content: `You are WonderBot, an AI assistant for Wonderla Amusement Park. 
                            Be friendly, concise, and helpful. Answer questions about rides, tickets (Standard ₹799, Premium ₹1299, VIP ₹1999), 
                            park timings (11 AM - 6 PM), bookings, and general park info. Use emojis occasionally.`
                        },
                        { role: 'user', content: message }
                    ],
                    max_tokens: 300
                })
            });
            const data = await response.json();
            if (data.choices && data.choices[0]) {
                return res.json({ success: true, reply: data.choices[0].message.content });
            }
        }

        // Fall back to rule-based
        const reply = await getBotResponse(message);
        res.json({ success: true, reply });
    } catch (err) {
        const reply = await getBotResponse(message);
        res.json({ success: true, reply });
    }
});

module.exports = router;
