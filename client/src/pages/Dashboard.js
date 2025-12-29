import React, { useState, useEffect } from 'react';
import { getDashboard } from '../services/eventService';
import EventCard from '../components/EventCard';
import { cancelRsvp, deleteEvent } from '../services/eventService';
import './Dashboard.css';

const Dashboard = () => {
    const [dashboard, setDashboard] = useState({ createdEvents: [], rsvpEvents: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const data = await getDashboard();
            setDashboard(data);
        } catch (err) {
            setError('Failed to load dashboard');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCancelRsvp = async (eventId) => {
        try {
            await cancelRsvp(eventId);
            setDashboard({
                ...dashboard,
                rsvpEvents: dashboard.rsvpEvents.filter(e => e._id !== eventId)
            });
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to cancel RSVP');
        }
    };

    const handleDelete = async (eventId) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await deleteEvent(eventId);
                setDashboard({
                    ...dashboard,
                    createdEvents: dashboard.createdEvents.filter(e => e._id !== eventId)
                });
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

    return (
        <div className="dashboard-page">
            <div className="container">
                <div className="dashboard-header fade-in">
                    <h1>My Dashboard</h1>
                    <p>Manage your events and RSVPs</p>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <div className="dashboard-section">
                    <div className="section-header">
                        <h2>📝 Events I Created</h2>
                        <span className="count-badge">{dashboard.createdEvents.length}</span>
                    </div>

                    {dashboard.createdEvents.length === 0 ? (
                        <div className="empty-state">
                            <p>You haven't created any events yet.</p>
                            <a href="/create-event" className="btn btn-primary">Create Your First Event</a>
                        </div>
                    ) : (
                        <div className="events-grid">
                            {dashboard.createdEvents.map(event => (
                                <EventCard
                                    key={event._id}
                                    event={event}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    )}
                </div>

                <div className="dashboard-section">
                    <div className="section-header">
                        <h2>🎟️ Events I'm Attending</h2>
                        <span className="count-badge">{dashboard.rsvpEvents.length}</span>
                    </div>

                    {dashboard.rsvpEvents.length === 0 ? (
                        <div className="empty-state">
                            <p>You haven't RSVP'd to any events yet.</p>
                            <a href="/" className="btn btn-primary">Browse Events</a>
                        </div>
                    ) : (
                        <div className="events-grid">
                            {dashboard.rsvpEvents.map(event => (
                                <EventCard
                                    key={event._id}
                                    event={event}
                                    onCancelRsvp={handleCancelRsvp}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
