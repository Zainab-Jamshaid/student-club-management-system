import API from "../api/axios";

// 📄 GET ALL STUDENTS
export const getStudents = async () => {
  const res = await API.get("/students");
  return res.data;
};

// ➕ ADD STUDENT (Dashboard)
export const addStudent = async (data) => {
  const res = await API.post("/students/add", data);
  return res.data;
};