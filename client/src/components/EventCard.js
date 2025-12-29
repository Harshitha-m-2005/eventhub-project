import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AvatarCircles from './AvatarCircles';
import './EventCard.css';

const EventCard = ({ event, onRsvp, onCancelRsvp, onDelete }) => {
    const { user, isAuthenticated } = useAuth();

    const isCreator = user && event.creator._id === user._id;
    const hasRsvp = user && event.attendees.some(attendee => attendee._id === user._id);
    const isFull = event.attendees.length >= event.capacity;
    const availableSpots = event.capacity - event.attendees.length;

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Prepare avatar data for AvatarCircles
    const avatarData = event.attendees.map(attendee => ({
        name: attendee.name,
        imageUrl: null, // We don't have user images yet
    }));

    return (
        <div className="event-card fade-in">
            <div className="event-image-container">
                <img src={event.imageUrl} alt={event.title} className="event-image" />
                <div className="event-category-badge">
                    <span className="badge badge-primary">{event.category}</span>
                </div>
                {isFull && <div className="full-badge">FULL</div>}
            </div>

            <div className="event-card-content">
                <h3 className="event-title">{event.title}</h3>

                <div className="event-meta">
                    <div className="meta-item">
                        <span className="meta-icon">📅</span>
                        <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-icon">🕐</span>
                        <span>{event.time}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-icon">📍</span>
                        <span>{event.location}</span>
                    </div>
                </div>

                <p className="event-description">
                    {event.description.length > 120
                        ? `${event.description.substring(0, 120)}...`
                        : event.description}
                </p>

                <div className="event-footer">
                    <div className="event-capacity">
                        {event.attendees.length > 0 ? (
                            <div className="attendees-section">
                                <AvatarCircles
                                    avatarUrls={avatarData}
                                    numPeople={event.attendees.length}
                                    maxVisible={3}
                                    className="sm"
                                />
                                <span className="attendee-count">
                                    {event.attendees.length} / {event.capacity}
                                </span>
                            </div>
                        ) : (
                            <div className="no-attendees">
                                <span className="capacity-icon">👥</span>
                                <span>0 / {event.capacity}</span>
                            </div>
                        )}
                        {availableSpots > 0 && availableSpots <= 5 && (
                            <span className="spots-warning">Only {availableSpots} spots left!</span>
                        )}
                    </div>

                    <div className="event-actions">
                        <Link to={`/events/${event._id}`} className="btn btn-sm btn-secondary">
                            View Details
                        </Link>

                        {isAuthenticated && !isCreator && (
                            <>
                                {hasRsvp ? (
                                    <button
                                        onClick={() => onCancelRsvp(event._id)}
                                        className="btn btn-sm btn-danger"
                                    >
                                        Cancel RSVP
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => onRsvp(event._id)}
                                        className="btn btn-sm btn-success"
                                        disabled={isFull}
                                    >
                                        {isFull ? 'Event Full' : 'RSVP'}
                                    </button>
                                )}
                            </>
                        )}

                        {isCreator && (
                            <button
                                onClick={() => onDelete(event._id)}
                                className="btn btn-sm btn-danger"
                            >
                                Delete
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventCard;
