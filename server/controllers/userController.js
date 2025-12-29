const User = require('../models/User');

// @desc    Get user dashboard (created events and RSVPs)
// @route   GET /api/users/dashboard
// @access  Private
const getDashboard = async (req, res) => {
    try {
        const user = await User.findById(req.user._id)
            .populate({
                path: 'createdEvents',
                populate: { path: 'attendees', select: 'name email' }
            })
            .populate({
                path: 'rsvpEvents',
                populate: { path: 'creator', select: 'name email' }
            });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            createdEvents: user.createdEvents,
            rsvpEvents: user.rsvpEvents
        });
    } catch (error) {
        console.error('Get dashboard error:', error);
        res.status(500).json({ message: 'Server error fetching dashboard' });
    }
};

module.exports = {
    getDashboard
};
