import api from './api';

// Get all events with optional filters
export const getEvents = async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.category) params.append('category', filters.category);
    if (filters.date) params.append('date', filters.date);
    if (filters.sort) params.append('sort', filters.sort);

    const response = await api.get(`/events?${params.toString()}`);
    return response.data;
};

// Get single event
export const getEvent = async (id) => {
    const response = await api.get(`/events/${id}`);
    return response.data;
};

// Create event
export const createEvent = async (eventData) => {
    const formData = new FormData();

    Object.keys(eventData).forEach(key => {
        if (eventData[key] !== null && eventData[key] !== undefined) {
            formData.append(key, eventData[key]);
        }
    });

    const response = await api.post('/events', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
};

// Update event
export const updateEvent = async (id, eventData) => {
    const formData = new FormData();

    Object.keys(eventData).forEach(key => {
        if (eventData[key] !== null && eventData[key] !== undefined) {
            formData.append(key, eventData[key]);
        }
    });

    const response = await api.put(`/events/${id}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
};

// Delete event
export const deleteEvent = async (id) => {
    const response = await api.delete(`/events/${id}`);
    return response.data;
};

// RSVP to event
export const rsvpEvent = async (id) => {
    const response = await api.post(`/events/${id}/rsvp`);
    return response.data;
};

// Cancel RSVP
export const cancelRsvp = async (id) => {
    const response = await api.delete(`/events/${id}/rsvp`);
    return response.data;
};

// Get user dashboard
export const getDashboard = async () => {
    const response = await api.get('/users/dashboard');
    return response.data;
};
