import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEvent, rsvpEvent, cancelRsvp, deleteEvent } from '../services/eventService';
import { useAuth } from '../context/AuthContext';
import './EventDetails.css';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchEvent = useCallback(async () => {
        try {
            const data = await getEvent(id);
            setEvent(data);
        } catch (err) {
            setError('Failed to load event');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchEvent();
    }, [fetchEvent]);

    const handleRsvp = async () => {
        try {
            const updatedEvent = await rsvpEvent(id);
            setEvent(updatedEvent);
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to RSVP');
        }
    };

    const handleCancelRsvp = async () => {
        try {
            const updatedEvent = await cancelRsvp(id);
            setEvent(updatedEvent);
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to cancel RSVP');
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await deleteEvent(id);
                navigate('/');
            } catch (err) {
                alert(err.response?.data?.message || 'Failed to delete event');
            }
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    if (error || !event) {
        return (
            <div className="container">
                <div className="alert alert-error">{error || 'Event not found'}</div>
            </div>
        );
    }

    const isCreator = user && event.creator._id === user._id;
    const hasRsvp = user && event.attendees.some(attendee => attendee._id === user._id);
    const isFull = event.attendees.length >= event.capacity;
    const availableSpots = event.capacity - event.attendees.length;

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="event-details-page">
            <div className="event-hero" style={{ backgroundImage: `url(${event.imageUrl})` }}>
                <div className="hero-overlay"></div>
                <div className="container">
                    <div className="hero-content fade-in">
                        <span className="badge badge-primary">{event.category}</span>
                        <h1>{event.title}</h1>
                        <div className="event-meta-large">
                            <span>📅 {formatDate(event.date)}</span>
                            <span>🕐 {event.time}</span>
                            <span>📍 {event.location}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="event-content">
                    <div className="event-main">
                        <div className="content-section">
                            <h2>About This Event</h2>
                            <p className="event-description-full">{event.description}</p>
                        </div>

                        <div className="content-section">
                            <h2>Event Details</h2>
                            <div className="details-grid">
                                <div className="detail-item">
                                    <span className="detail-label">Organized by</span>
                                    <span className="detail-value">{event.creator.name}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Date</span>
                                    <span className="detail-value">{formatDate(event.date)}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Time</span>
                                    <span className="detail-value">{event.time}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Location</span>
                                    <span className="detail-value">{event.location}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Category</span>
                                    <span className="detail-value">{event.category}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Capacity</span>
                                    <span className="detail-value">
                                        {event.attendees.length} / {event.capacity}
                                        {isFull && <span className="full-indicator"> (FULL)</span>}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {event.attendees.length > 0 && (
                            <div className="content-section">
                                <h2>Attendees ({event.attendees.length})</h2>
                                <div className="attendees-list">
                                    {event.attendees.map(attendee => (
                                        <div key={attendee._id} className="attendee-item">
                                            <div className="attendee-avatar">
                                                {attendee.name.charAt(0).toUpperCase()}
                                            </div>
                                            <span>{attendee.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="event-sidebar">
                        <div className="sidebar-card">
                            <div className="capacity-info">
                                <h3>Availability</h3>
                                <div className="capacity-bar">
                                    <div
                                        className="capacity-fill"
                                        style={{ width: `${(event.attendees.length / event.capacity) * 100}% ` }}
                                    ></div>
                                </div>
                                <p className="capacity-text">
                                    {availableSpots > 0
                                        ? `${availableSpots} spot${availableSpots !== 1 ? 's' : ''} remaining`
                                        : 'Event is full'}
                                </p>
                            </div>

                            {isAuthenticated && !isCreator && (
                                <div className="action-buttons">
                                    {hasRsvp ? (
                                        <button onClick={handleCancelRsvp} className="btn btn-danger btn-lg">
                                            Cancel RSVP
                                        </button>
                                    ) : (
                                        <button
                                            onClick={handleRsvp}
                                            className="btn btn-success btn-lg"
                                            disabled={isFull}
                                        >
                                            {isFull ? 'Event Full' : 'RSVP Now'}
                                        </button>
                                    )}
                                </div>
                            )}

                            {isCreator && (
                                <div className="action-buttons">
                                    <button onClick={() => navigate(`/ edit - event / ${event._id} `)} className="btn btn-primary btn-lg">
                                        Edit Event
                                    </button>
                                    <button onClick={handleDelete} className="btn btn-danger btn-lg">
                                        Delete Event
                                    </button>
                                </div>
                            )}

                            {!isAuthenticated && (
                                <div className="auth-prompt">
                                    <p>Please login to RSVP to this event</p>
                                    <button onClick={() => navigate('/login')} className="btn btn-primary btn-lg">
                                        Login
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
