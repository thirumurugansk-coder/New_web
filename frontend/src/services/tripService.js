import api from "./api";

export const getSavedTrips = (search = "") =>
  api.get("/saved-trips", { params: search ? { search } : {} }).then((res) => res.data);

export const createTrip = (data) => api.post("/saved-trips", data).then((res) => res.data);

export const deleteTrip = (id) => api.delete(`/saved-trips/${id}`).then((res) => res.data);
