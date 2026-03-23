import api from "./api";

const API = "/leave-types";

// CREATE
export const createLeaveType = (leaveType) => {
    return api.post(API, leaveType);
};

// UPDATE
export const updateLeaveType = (id, leaveType) => {
    return api.put(`${API}/${id}`, leaveType);
};

// DELETE
export const deleteLeaveType = (id) => {
    return api.delete(`${API}/${id}`);
};

// GET ALL
export const getAllLeaveTypes = (page = 0, size = 5) => {
    return api.get(`${API}?page=${page}&size=${size}`);
};

// SEARCH
export const searchLeaveTypes = (name, page = 0, size = 10) => {
    return api.get(`${API}/search?name=${name}&page=${page}&size=${size}`);
};