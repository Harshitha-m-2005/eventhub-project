import React, { useState, useEffect } from 'react';
import { getEvents, rsvpEvent, cancelRsvp, deleteEvent } from '../services/eventService';
import EventCard from '../components/EventCard';
import './Home.css';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        search: '',
        category: 'All',
        sort: 'date-asc'
    });

    const categories = ['All', 'Conference', 'Workshop', 'Meetup', 'Webinar', 'Social', 'Sports', 'Music', 'Other'];

    useEffect(() => {
        fetchEvents();
    }, [filters]);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const filterParams = {
                ...(filters.search && { search: filters.search }),
                ...(filters.category !== 'All' && { category: filters.category }),
                sort: filters.sort
            };
            const data = await getEvents(filterParams);
            setEvents(data);
            setError('');
        } catch (err) {
            setError('Failed to load events');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleRsvp = async (eventId) => {
        try {
            const updatedEvent = await rsvpEvent(eventId);
            setEvents(events.map(e => e._id === eventId ? updatedEvent : e));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to RSVP');
        }
    };

    const handleCancelRsvp = async (eventId) => {
        try {
            const updatedEvent = await cancelRsvp(eventId);
            setEvents(events.map(e => e._id === eventId ? updatedEvent : e));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to cancel RSVP');
        }
    };

    const handleDelete = async (eventId) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await deleteEvent(eventId);
                setEvents(events.filter(e => e._id !== eventId));
            } catch (err) {
                alert(err.response?.data?.message || 'Failed to delete event');
            }
        }
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="home-page">
            <div className="hero-section">
                <div className="container">
                    <h1 className="hero-title">Discover Amazing Events</h1>
                    <p className="hero-subtitle">
                        Connect with your community through exciting events and experiences
                    </p>
                </div>
            </div>

            <div className="container">
                <div className="filters-section">
                    <div className="search-box">
                        <input
                            type="text"
                            name="search"
                            className="form-input"
                            placeholder="🔍 Search events..."
                            value={filters.search}
                            onChange={handleFilterChange}
                        />
                    </div>

                    <div className="filter-controls">
                        <select
                            name="category"
                            className="form-select"
                            value={filters.category}
                            onChange={handleFilterChange}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>

                        <select
                            name="sort"
                            className="form-select"
                            value={filters.sort}
                            onChange={handleFilterChange}
                        >
                            <option value="date-asc">Date (Earliest First)</option>
                            <option value="date-desc">Date (Latest First)</option>
                            <option value="title">Title (A-Z)</option>
                        </select>
                    </div>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                    </div>
                ) : events.length === 0 ? (
                    <div className="no-events">
                        <h3>No events found</h3>
                        <p>Try adjusting your filters or check back later for new events!</p>
                    </div>
                ) : (
                    <div className="events-grid">
                        {events.map(event => (
                            <EventCard
                                key={event._id}
                                event={event}
                                onRsvp={handleRsvp}
                                onCancelRsvp={handleCancelRsvp}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
