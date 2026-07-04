import API from "../api/axios";

// JOIN
export const joinClub = async (data) => {
  return await API.post("/membership", data);
};

// GET MY CLUBS
export const getMyClubs = async (studentId) => {
  return await API.get(`/membership/${studentId}`);
};

// LEAVE
export const leaveClub = async (data) => {
  return await API.delete("/membership", { data });
};