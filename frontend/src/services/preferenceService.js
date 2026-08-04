import api from "./api";

export const getPreferences = () => api.get("/preferences").then((res) => res.data);

export const savePreferences = (data) => api.post("/preferences", data).then((res) => res.data);

export const updatePreferences = (data) => api.put("/preferences", data).then((res) => res.data);
