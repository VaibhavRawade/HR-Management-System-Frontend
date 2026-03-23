import api from "./api";

const API = "/employees";

// CREATE
export const createEmployee = (employee) => {
    return api.post(API, employee);
};

// UPDATE
export const updateEmployee = (id, employee) => {
    return api.patch(`${API}/${id}`, employee);
};

// DELETE
export const deleteEmployee = (id) => {
    return api.delete(`${API}/${id}`);
};

// GET ALL
export const getAllEmployee = (page = 0, size = 5) => {
    return api.get(`${API}?page=${page}&size=${size}`);
};

// SEARCH
export const searchEmployee = (name, page = 0, size = 10) => {
    return api.get(`${API}/search?name=${name}&page=${page}&size=${size}`);
};

// ADMIN DASHBOARD SUMMARY
export const getAdminDashboardSummary = () => {
    return api.get(`${API}/admin-dashboard-summary`);
};

 // GET ALL LEAVES (ADMIN)
export const getAdminLeaves = (page = 0, size = 10) => {
    return api.get(`${API}/admin/leaves?page=${page}&size=${size}`);
};

// APPROVE LEAVE (ADMIN)
export const approveLeaveAdmin = (employeeId, leaveId) => {
    return api.put(`${API}/approve-leave-admin/${employeeId}/${leaveId}`);
};

// GET EMPLOYEE DASHBOARD WITH {ID}
export const getEmployeeDashboard = (employeeId) => {
    return api.get(`${API}/${employeeId}/employee-dashboard`);
};


// GET EMPLOYEE LEAVE LIST WITH {ID} (WITH PAGINATION)
export const getEmployeeLeaves = (employeeId, page = 0, size = 5) => {
    return api.get(`${API}/employee-dashboard-leave-list/${employeeId}?page=${page}&size=${size}`);
};

// ✅ Apply Leave
export const applyLeave = (data) => {
    return api.post(`${API}/employee-dashboard-leave-apply`, data);
};

// UPLOAD EMPLOYEE IMAGE
export const uploadEmployeeImage = (id, file) => {
    const formData = new FormData();
    formData.append("file", file);

    return api.post(`${API}/upload-image/${id}`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

// GET EMPLOYEE BY ID
export const getEmployeeById = (id) => {
    return api.get(`${API}/${id}`);
};