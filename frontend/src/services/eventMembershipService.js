import API from "../api/axios";

// join
export const joinEvent = (data) =>
  API.post("/event-membership", data);

// my events
export const getMyEvents = (studentId) =>
  API.get(`/event-membership/${studentId}`);

// leave
export const leaveEvent = (data) =>
  API.delete("/event-membership", { data });