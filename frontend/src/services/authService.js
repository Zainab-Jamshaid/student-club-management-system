import API from "../api/axios";

// 🔐 LOGIN
export const loginUser = async (data) => {
  const res = await API.post("/students/login", data);

  const result = res.data;

  // ✅ SAVE DATA
  localStorage.setItem("token", result.token);
  localStorage.setItem("email", result.email);
  localStorage.setItem("studentId", result.id);

  // 🔥 IMPORTANT (name for navbar)
  localStorage.setItem("name", result.name || result.email);

  return result;
};

// 📝 REGISTER
export const registerUser = async (data) => {
  return await API.post("/students", data);
};