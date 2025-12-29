const Event = require('../models/Event');
const User = require('../models/User');
const mongoose = require('mongoose');
const { uploadToCloudinary, deleteFromCloudinary } = require('../utils/cloudinary');

// @desc    Get all events with search and filter
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res) => {
    try {
        const { search, category, date, sort } = req.query;

        let query = {};

        // Search by title
        if (search) {
            query.title = { $regex: search, $options: 'i' };
        }

        // Filter by category
        if (category && category !== 'All') {
            query.category = category;
        }

        // Filter by date
        if (date) {
            const filterDate = new Date(date);
            const nextDay = new Date(filterDate);
            nextDay.setDate(nextDay.getDate() + 1);
            query.date = { $gte: filterDate, $lt: nextDay };
        }

        // Build sort object
        let sortOption = {};
        if (sort === 'date-asc') {
            sortOption = { date: 1 };
        } else if (sort === 'date-desc') {
            sortOption = { date: -1 };
        } else if (sort === 'title') {
            sortOption = { title: 1 };
        } else {
            sortOption = { createdAt: -1 }; // Default: newest first
        }

        const events = await Event.find(query)
            .populate('creator', 'name email')
            .populate('attendees', 'name email')
            .sort(sortOption);

        res.json(events);
    } catch (error) {
        console.error('Get events error:', error);
        res.status(500).json({ message: 'Server error fetching events' });
    }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
const getEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id)
            .populate('creator', 'name email')
            .populate('attendees', 'name email');

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        res.json(event);
    } catch (error) {
        console.error('Get event error:', error);
        if (error.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.status(500).json({ message: 'Server error fetching event' });
    }
};

// @desc    Create new event
// @route   POST /api/events
// @access  Private
const createEvent = async (req, res) => {
    try {
        const { title, description, date, time, location, capacity, category } = req.body;

        // Validation
        if (!title || !description || !date || !time || !location || !capacity) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        if (capacity < 1) {
            return res.status(400).json({ message: 'Capacity must be at least 1' });
        }

        // Handle image upload
        let imageUrl = 'https://via.placeholder.com/800x400?text=Event+Image';
        let imagePublicId = null;

        if (req.file) {
            const result = await uploadToCloudinary(req.file.path);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        // Create event
        const event = await Event.create({
            title,
            description,
            date,
            time,
            location,
            capacity: parseInt(capacity),
            category: category || 'Other',
            imageUrl,
            imagePublicId,
            creator: req.user._id
        });

        // Add event to user's createdEvents
        await User.findByIdAndUpdate(req.user._id, {
            $push: { createdEvents: event._id }
        });

        const populatedEvent = await Event.findById(event._id)
            .populate('creator', 'name email');

        res.status(201).json(populatedEvent);
    } catch (error) {
        console.error('Create event error:', error);
        res.status(500).json({ message: 'Server error creating event' });
    }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private (Owner only)
const updateEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check ownership
        if (event.creator.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to update this event' });
        }

        const { title, description, date, time, location, capacity, category } = req.body;

        // Validate capacity if being updated
        if (capacity && capacity < event.attendees.length) {
            return res.status(400).json({
                message: `Cannot reduce capacity below current attendee count (${event.attendees.length})`
            });
        }

        // Handle image upload
        if (req.file) {
            // Delete old image from Cloudinary if exists
            if (event.imagePublicId) {
                await deleteFromCloudinary(event.imagePublicId);
            }

            const result = await uploadToCloudinary(req.file.path);
            event.imageUrl = result.secure_url;
            event.imagePublicId = result.public_id;
        }

        // Update fields
        event.title = title || event.title;
        event.description = description || event.description;
        event.date = date || event.date;
        event.time = time || event.time;
        event.location = location || event.location;
        event.capacity = capacity || event.capacity;
        event.category = category || event.category;

        const updatedEvent = await event.save();
        const populatedEvent = await Event.findById(updatedEvent._id)
            .populate('creator', 'name email')
            .populate('attendees', 'name email');

        res.json(populatedEvent);
    } catch (error) {
        console.error('Update event error:', error);
        res.status(500).json({ message: 'Server error updating event' });
    }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private (Owner only)
const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check ownership
        if (event.creator.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to delete this event' });
        }

        // Delete image from Cloudinary if exists
        if (event.imagePublicId) {
            await deleteFromCloudinary(event.imagePublicId);
        }

        // Remove event from all attendees' rsvpEvents
        await User.updateMany(
            { _id: { $in: event.attendees } },
            { $pull: { rsvpEvents: event._id } }
        );

        // Remove event from creator's createdEvents
        await User.findByIdAndUpdate(req.user._id, {
            $pull: { createdEvents: event._id }
        });

        await event.deleteOne();

        res.json({ message: 'Event deleted successfully' });
    } catch (error) {
        console.error('Delete event error:', error);
        res.status(500).json({ message: 'Server error deleting event' });
    }
};

// @desc    RSVP to event (with concurrency handling)
// @route   POST /api/events/:id/rsvp
// @access  Private
const rsvpEvent = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const eventId = req.params.id;
        const userId = req.user._id;

        // Use atomic operation with session for concurrency control
        const event = await Event.findOneAndUpdate(
            {
                _id: eventId,
                // Check capacity atomically
                $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] },
                // Ensure user hasn't already RSVP'd
                attendees: { $ne: userId }
            },
            {
                // Add user to attendees (atomic operation)
                $addToSet: { attendees: userId }
            },
            {
                new: true,
                session,
                runValidators: true
            }
        ).populate('creator', 'name email').populate('attendees', 'name email');

        if (!event) {
            await session.abortTransaction();

            // Check if event exists
            const existingEvent = await Event.findById(eventId);
            if (!existingEvent) {
                return res.status(404).json({ message: 'Event not found' });
            }

            // Check if already RSVP'd
            if (existingEvent.attendees.includes(userId)) {
                return res.status(400).json({ message: 'You have already RSVP\'d to this event' });
            }

            // Must be full
            return res.status(400).json({ message: 'Event is full' });
        }

        // Add event to user's rsvpEvents
        await User.findByIdAndUpdate(
            userId,
            { $addToSet: { rsvpEvents: eventId } },
            { session }
        );

        await session.commitTransaction();
        res.json(event);
    } catch (error) {
        await session.abortTransaction();
        console.error('RSVP event error:', error);
        res.status(500).json({ message: 'Server error processing RSVP' });
    } finally {
        session.endSession();
    }
};

// @desc    Cancel RSVP
// @route   DELETE /api/events/:id/rsvp
// @access  Private
const cancelRsvp = async (req, res) => {
    try {
        const eventId = req.params.id;
        const userId = req.user._id;

        const event = await Event.findByIdAndUpdate(
            eventId,
            { $pull: { attendees: userId } },
            { new: true }
        ).populate('creator', 'name email').populate('attendees', 'name email');

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Remove event from user's rsvpEvents
        await User.findByIdAndUpdate(userId, {
            $pull: { rsvpEvents: eventId }
        });

        res.json(event);
    } catch (error) {
        console.error('Cancel RSVP error:', error);
        res.status(500).json({ message: 'Server error canceling RSVP' });
    }
};

module.exports = {
    getEvents,
    getEvent,
    createEvent,
    updateEvent,
    deleteEvent,
    rsvpEvent,
    cancelRsvp
};
