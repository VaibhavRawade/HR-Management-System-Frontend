import api from "./api";

const API = "/departments";

// CREATE
export const createDepartment = (department) => {
    return api.post(API, department);
};

// UPDATE
export const updateDepartment = (id, department) => {
    return api.put(`${API}/${id}`, department);
};

// DELETE
export const deleteDepartment = (id) => {
    return api.delete(`${API}/${id}`);
};

// GET ALL
export const getAllDepartments = (page = 0, size = 5) => {
    return api.get(`${API}?page=${page}&size=${size}`);
};

// SEARCH
export const searchDepartments = (name, page = 0, size = 10) => {
    return api.get(`${API}/search?name=${name}&page=${page}&size=${size}`);
};