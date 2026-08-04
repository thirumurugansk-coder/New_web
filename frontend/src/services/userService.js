import api from "./api";

export const getUserById = (id) => api.get(`/users/${id}`).then((res) => res.data);

export const updateUserProfile = (id, data) => api.put(`/users/${id}`, data).then((res) => res.data);

export const deleteUserAccount = (id) => api.delete(`/users/${id}`).then((res) => res.data);
