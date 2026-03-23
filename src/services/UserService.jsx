import axios from "axios";
import api from "./api"; // ✅ import interceptor

const API = "/user";

// ✅ LOGIN (NO TOKEN HERE)
// export const loginUser = (loginData) => {
//     return axios.post("http://localhost:8086/api/user/login", loginData);
// };

export const loginUser = async (loginData) => {
    try {
        const res = await api.post("/user/login", loginData);
        return res.data; // only return the useful part
    } catch (error) {
        // Optional: add custom logic per API
        console.error("Login failed:", error.response?.data || error.message);
        throw error; // let the component decide how to show error
    }
};

// CREATE USER
export const createUser = (user) => {
    return api.post(`${API}/create`, user);
};

// GET ALL USERS
export const getAllUsers = (page = 0, size = 5) => {
    return api.get(`${API}?page=${page}&size=${size}`);
};

// DELETE USER
export const deleteUser = (id) => {
    return api.delete(`${API}/${id}`);
};

// GET USER BY ID
export const getUserById = (id) => {
    return api.get(`${API}/${id}`);
};

// UPDATE USER
export const updateUser = (id, user) => {
    return api.patch(`${API}/${id}`, user);
};

// SEARCH USER (with pagination)
export const searchUsers = (username, page = 0, size = 10) => {
    return api.get(`${API}/search`, {
        params: {
            username: username,
            page: page,
            size: size
        }
    });
};