import API from "../api/axios";

export const getEvents = () => API.get("/events");

export const createEvent = (data) => API.post("/events", data);

export const updateEvent = (id, data) => API.put(`/events/${id}`, data);

export const deleteEvent = (id) => API.delete(`/events/${id}`);

export const searchEvents = (name) =>
  API.get(`/events/search/${name}`);