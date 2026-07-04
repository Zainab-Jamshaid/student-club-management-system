import API from "../api/axios";

// GET ALL CLUBS
export const getAllClubs = async () => {
  return await API.get("/clubs");
};