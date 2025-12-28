const express = require('express');
const router = express.Router();

// Mock Data for chairs
const chairs = [
    { chair_id: 1, chair_number: 'C1', ward_name: 'General Ward' },
    { chair_id: 2, chair_number: 'C2', ward_name: 'General Ward' },
    { chair_id: 3, chair_number: 'P1', ward_name: 'Private Ward' },
    { chair_id: 4, chair_number: 'P2', ward_name: 'Private Ward' },
];

let bookings = [];

// Get available slots
router.post('/available-slots', (req, res) => {
    const { date, slotTime, patientId } = req.body;

    // Simple mock logic: If not booked, it's available.
    // In a real app, we'd check against the bookings array for date/time collisions.

    /* 
       For this mock, let's just return all chairs EXCEPT those booked for this specific slot.
    */

    const bookedChairIds = bookings
        .filter(b => b.date === date && b.slotTime === slotTime)
        .map(b => b.chairId);

    const availableChairs = chairs.filter(c => !bookedChairIds.includes(c.chair_id));

    res.json({
        status: 'success',
        availableChairs
    });
});

// Confirm Booking
router.post('/confirm', (req, res) => {
    const { patientId, chairId, date, slotTime } = req.body;

    if (!patientId || !chairId || !date || !slotTime) {
        return res.status(400).json({ error: 'Missing booking details' });
    }

    // Check if already booked (double booking prevention mock)
    const exists = bookings.find(b =>
        b.date === date &&
        b.slotTime === slotTime &&
        b.chairId === chairId
    );

    if (exists) {
        return res.status(409).json({ error: 'Chair already booked!' });
    }

    const newBooking = {
        id: bookings.length + 1,
        patientId,
        chairId,
        date,
        slotTime,
        status: 'confirmed'
    };

    bookings.push(newBooking);

    res.json({
        status: 'success',
        message: 'Booking confirmed successfully!',
        booking: newBooking
    });
});

// DEBUG: View all bookings
router.get('/all', (req, res) => {
    res.json(bookings);
});

module.exports = router;
