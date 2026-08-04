import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Moon, Sun, Bell, LogOut, Trash2, Palette, Check } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import Modal from "../components/Modal";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../components/Toast";
import { deleteUserAccount } from "../services/userService";

const Toggle = ({ checked, onChange }) => (
  <button
    onClick={onChange}
    className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-ocean-600" : "bg-slate-300 dark:bg-white/10"}`}
  >
    <span
      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
        checked ? "translate-x-5" : "translate-x-0.5"
      }`}
    />
  </button>
);

const Settings = () => {
  const { user, logout, updateLocalUser } = useAuth();
  const { darkMode, toggleDarkMode, colorTheme, setColorTheme, THEMES } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(user?.notificationsEnabled ?? true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await deleteUserAccount(user._id);
      showToast("Account deleted. We're sorry to see you go.", "info");
      await logout();
      navigate("/signup");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to delete account", "error");
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="mb-6 font-display text-2xl font-bold text-slate-800 dark:text-white">Settings</h1>

      <div className="max-w-2xl space-y-6">
        <div className="card space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon className="h-5 w-5 text-ocean-500" /> : <Sun className="h-5 w-5 text-amber-500" />}
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">Dark mode</p>
                <p className="text-xs text-slate-400">Switch between light and low-light interface</p>
              </div>
            </div>
            <Toggle checked={darkMode} onChange={toggleDarkMode} />
          </div>

          <div className="border-t border-slate-100 pt-5 dark:border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <Palette className="h-5 w-5 text-ocean-500" />
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">Color Palette</p>
                <p className="text-xs text-slate-400">Select your preferred accent theme</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setColorTheme(theme.id)}
                  className={`flex flex-col items-center justify-between rounded-xl border p-3 text-left transition ${
                    colorTheme === theme.id
                      ? "border-ocean-500 bg-ocean-50/50 dark:border-ocean-400 dark:bg-white/10"
                      : "border-slate-200 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/20"
                  }`}
                >
                  <div className="mb-2 flex items-center gap-1.5">
                    <span className="h-4 w-4 rounded-full shadow-sm" style={{ backgroundColor: theme.primary }} />
                    <span className="h-3 w-3 rounded-full shadow-sm" style={{ backgroundColor: theme.accent }} />
                  </div>
                  <div className="flex w-full items-center justify-between">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{theme.name}</span>
                    {colorTheme === theme.id && <Check className="h-3.5 w-3.5 text-ocean-500" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-5 dark:border-white/10">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-ocean-500" />
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">Notifications</p>
                <p className="text-xs text-slate-400">Get trip reminders and safety alerts</p>
              </div>
            </div>
            <Toggle
              checked={notifications}
              onChange={() => {
                setNotifications((n) => !n);
                updateLocalUser({ notificationsEnabled: !notifications });
              }}
            />
          </div>
        </div>

        <div className="card">
          <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5">
            <LogOut className="h-5 w-5 text-ocean-500" /> Log out
          </button>
        </div>

        <div className="card border border-red-100 dark:border-red-900/40">
          <h3 className="mb-1 font-semibold text-red-600">Danger zone</h3>
          <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
            Deleting your account removes all your trips, preferences, and profile data permanently.
          </p>
          <button onClick={() => setShowDeleteModal(true)} className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
            <Trash2 className="h-4 w-4" /> Delete account
          </button>
        </div>
      </div>

      <Modal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete your account?"
        footer={
          <>
            <button onClick={() => setShowDeleteModal(false)} className="btn-secondary">
              Cancel
            </button>
            <button
              onClick={handleDeleteAccount}
              disabled={confirmText !== "DELETE" || deleting}
              className="rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
            >
              {deleting ? "Deleting..." : "Delete permanently"}
            </button>
          </>
        }
      >
        <p className="mb-3">This action cannot be undone. All your data will be permanently removed.</p>
        <label className="label-text">Type DELETE to confirm</label>
        <input
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          className="input-field"
          placeholder="DELETE"
        />
      </Modal>
    </DashboardLayout>
  );
};

export default Settings;
