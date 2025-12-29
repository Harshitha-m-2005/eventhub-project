const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide an event title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please provide an event description'],
        maxlength: [2000, 'Description cannot be more than 2000 characters']
    },
    date: {
        type: Date,
        required: [true, 'Please provide an event date']
    },
    time: {
        type: String,
        required: [true, 'Please provide an event time']
    },
    location: {
        type: String,
        required: [true, 'Please provide an event location'],
        trim: true
    },
    capacity: {
        type: Number,
        required: [true, 'Please provide event capacity'],
        min: [1, 'Capacity must be at least 1'],
        max: [10000, 'Capacity cannot exceed 10000']
    },
    imageUrl: {
        type: String,
        default: 'https://via.placeholder.com/800x400?text=Event+Image'
    },
    imagePublicId: {
        type: String
    },
    category: {
        type: String,
        enum: ['Conference', 'Workshop', 'Meetup', 'Webinar', 'Social', 'Sports', 'Music', 'Other'],
        default: 'Other'
    },
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    attendees: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    status: {
        type: String,
        enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
        default: 'upcoming'
    }
}, {
    timestamps: true,
    optimisticConcurrency: true // Enable optimistic locking for concurrency control
});

// Index for faster queries
eventSchema.index({ date: 1, title: 1 });
eventSchema.index({ creator: 1 });
eventSchema.index({ attendees: 1 });

// Virtual for available spots
eventSchema.virtual('availableSpots').get(function () {
    return this.capacity - this.attendees.length;
});

// Virtual for isFull
eventSchema.virtual('isFull').get(function () {
    return this.attendees.length >= this.capacity;
});

// Ensure virtuals are included in JSON
eventSchema.set('toJSON', { virtuals: true });
eventSchema.set('toObject', { virtuals: true });

// Pre-save middleware to validate capacity
eventSchema.pre('save', function (next) {
    if (this.attendees.length > this.capacity) {
        next(new Error('Event capacity exceeded'));
    }
    next();
});

module.exports = mongoose.model('Event', eventSchema);
