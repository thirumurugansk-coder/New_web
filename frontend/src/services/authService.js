import api from "./api";

export const registerUser = (data) => api.post("/auth/register", data).then((res) => res.data);

export const loginUser = (data) => api.post("/auth/login", data).then((res) => res.data);

export const googleLogin = (credential) => api.post("/auth/google", { credential }).then((res) => res.data);

export const logoutUser = () => api.post("/auth/logout").then((res) => res.data);

export const fetchCurrentUser = () => api.get("/auth/me").then((res) => res.data);

export const sendEmailOTP = (email) => api.post("/auth/send-otp", { email }).then((res) => res.data);

export const verifyEmailOTP = (email, otp) => api.post("/auth/verify-otp", { email, otp }).then((res) => res.data);
