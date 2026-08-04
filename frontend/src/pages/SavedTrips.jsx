import React, { useEffect, useState } from "react";
import { Search, Plus, MapPinned } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import TripCard from "../components/TripCard";
import Modal from "../components/Modal";
import LoadingSpinner from "../components/LoadingSpinner";
import { useToast } from "../components/Toast";
import { getSavedTrips, createTrip, deleteTrip } from "../services/tripService";

const SavedTrips = () => {
  const { showToast } = useToast();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ tripName: "", destination: "", image: "", travelDate: "", notes: "" });

  const loadTrips = async (query = "") => {
    setLoading(true);
    try {
      const { trips: data } = await getSavedTrips(query);
      setTrips(data);
    } catch (err) {
      showToast("Failed to load trips", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrips();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => loadTrips(search), 400);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createTrip(form);
      showToast("Trip saved!", "success");
      setForm({ tripName: "", destination: "", image: "", travelDate: "", notes: "" });
      setShowModal(false);
      loadTrips(search);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to save trip", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTrip(id);
      setTrips((prev) => prev.filter((t) => t._id !== id));
      showToast("Trip removed", "info");
    } catch (err) {
      showToast("Failed to delete trip", "error");
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Saved Trips</h1>
        <button onClick={() => setShowModal(true)} className="btn-primary w-fit">
          <Plus className="h-4 w-4" /> Save a trip
        </button>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search saved trips..."
          className="input-field pl-10"
        />
      </div>

      {loading ? (
        <LoadingSpinner label="Loading your trips..." />
      ) : trips.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 py-16 text-center">
          <MapPinned className="h-10 w-10 text-slate-300" />
          <p className="font-medium text-slate-600 dark:text-slate-300">No saved trips yet</p>
          <p className="text-sm text-slate-400">Start planning by saving your first destination.</p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip) => (
            <TripCard key={trip._id} trip={trip} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Save a new trip">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="label-text">Trip name</label>
            <input name="tripName" required value={form.tripName} onChange={handleChange} className="input-field" placeholder="Summer in Bali" />
          </div>
          <div>
            <label className="label-text">Destination</label>
            <input name="destination" required value={form.destination} onChange={handleChange} className="input-field" placeholder="Bali, Indonesia" />
          </div>
          <div>
            <label className="label-text">Image URL (optional)</label>
            <input name="image" value={form.image} onChange={handleChange} className="input-field" placeholder="https://..." />
          </div>
          <div>
            <label className="label-text">Travel date (optional)</label>
            <input type="date" name="travelDate" value={form.travelDate} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label className="label-text">Notes (optional)</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} className="input-field resize-none" />
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving ? "Saving..." : "Save trip"}
          </button>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export default SavedTrips;
