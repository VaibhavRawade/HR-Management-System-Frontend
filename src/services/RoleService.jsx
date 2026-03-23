import api from "./api";

const API = "/roles";

// CREATE
export const createRole = (role) => {
    return api.post(API, role);
};

// UPDATE
export const updateRole = (id, role) => {
    return api.put(`${API}/${id}`, role);
};

// DELETE
export const deleteRole = (id) => {
    return api.delete(`${API}/${id}`);
};

// GET ALL
export const getAllRoles = (page = 0, size = 5) => {
    return api.get(`${API}?page=${page}&size=${size}`);
};

// GET BY ID
export const getRoleById = (id) => {
    return api.get(`${API}/${id}`);
};

export const searchRoles = (name, page, size) => {
    return api.get(`/roles/search?name=${name}&page=${page}&size=${size}`);
};