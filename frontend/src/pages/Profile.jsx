import React, { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import ProfileCard from "../components/ProfileCard";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import { updateUserProfile } from "../services/userService";
import { getPreferences, updatePreferences } from "../services/preferenceService";

const DESTINATION_TYPES = ["Beach", "Mountain", "City", "Historical", "Countryside", "Wildlife"];
const BUDGETS = ["Low", "Medium", "High", "Luxury"];
const TRANSPORTS = ["Flight", "Train", "Bus", "Car", "Bike"];
const FOOD_PREFS = ["No Preference", "Vegetarian", "Vegan", "Non-Vegetarian", "Local Cuisine"];
const ADVENTURE_LEVELS = ["Relaxed", "Moderate", "High", "Extreme"];

const Profile = () => {
  const { user, updateLocalUser } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    bio: user?.bio || "",
    country: user?.country || "",
    profileImage: user?.profileImage || "",
  });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [prefs, setPrefs] = useState({
    destinationType: "",
    budget: "",
    transport: "",
    foodPreference: "No Preference",
    adventureLevel: "Moderate",
  });
  const [savingPrefs, setSavingPrefs] = useState(false);

  useEffect(() => {
    const loadPrefs = async () => {
      try {
        const { preferences } = await getPreferences();
        setPrefs({
          destinationType: preferences.destinationType || "",
          budget: preferences.budget || "",
          transport: preferences.transport || "",
          foodPreference: preferences.foodPreference || "No Preference",
          adventureLevel: preferences.adventureLevel || "Moderate",
        });
      } catch (err) {
        // ignore, defaults will be used
      }
    };
    loadPrefs();
  }, []);

  const handlePrefsChange = (e) => setPrefs((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handlePrefsSubmit = async (e) => {
    e.preventDefault();
    setSavingPrefs(true);
    try {
      await updatePreferences(prefs);
      showToast("Travel preferences saved", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to save preferences", "error");
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handlePasswordChange = (e) => setPasswordForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast("Image must be smaller than 2MB", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, profileImage: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const { user: updated } = await updateUserProfile(user._id, form);
      updateLocalUser(updated);
      showToast("Profile updated successfully", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to update profile", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      showToast("New passwords do not match", "error");
      return;
    }
    setSavingPassword(true);
    try {
      await updateUserProfile(user._id, {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordForm({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
      showToast("Password updated successfully", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to update password", "error");
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="mb-6 font-display text-2xl font-bold text-slate-800 dark:text-white">My Profile</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-1">
          <ProfileCard user={{ ...user, ...form }} />
          <button
            onClick={() => fileInputRef.current.click()}
            className="btn-secondary w-full"
          >
            <Camera className="h-4 w-4" /> Change photo
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </div>

        <div className="space-y-6 lg:col-span-2">
          <form onSubmit={handleProfileSubmit} className="card space-y-4">
            <h3 className="font-semibold text-slate-800 dark:text-white">Personal information</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-text">Full name</label>
                <input name="name" value={form.name} onChange={handleChange} className="input-field" />
              </div>
              <div>
                <label className="label-text">Phone number</label>
                <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="+1 555 000 1234" />
              </div>
              <div>
                <label className="label-text">Country</label>
                <input name="country" value={form.country} onChange={handleChange} className="input-field" placeholder="United States" />
              </div>
              <div className="sm:col-span-2">
                <label className="label-text">Bio</label>
                <textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  rows={3}
                  maxLength={300}
                  className="input-field resize-none"
                  placeholder="Tell fellow travelers a bit about yourself"
                />
              </div>
            </div>
            <button type="submit" disabled={savingProfile} className="btn-primary">
              {savingProfile ? "Saving..." : "Save changes"}
            </button>
          </form>

          <form onSubmit={handlePasswordSubmit} className="card space-y-4">
            <h3 className="font-semibold text-slate-800 dark:text-white">Update password</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {user?.googleId && !user?.password === false && (
                <div className="sm:col-span-2 text-xs text-slate-400">
                  If you signed up with Google, leave current password blank the first time you set one.
                </div>
              )}
              <div>
                <label className="label-text">Current password</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text">New password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text">Confirm new password</label>
                <input
                  type="password"
                  name="confirmNewPassword"
                  value={passwordForm.confirmNewPassword}
                  onChange={handlePasswordChange}
                  className="input-field"
                />
              </div>
            </div>
            <button type="submit" disabled={savingPassword} className="btn-primary">
              {savingPassword ? "Updating..." : "Update password"}
            </button>
          </form>

          <form onSubmit={handlePrefsSubmit} className="card space-y-4">
            <h3 className="font-semibold text-slate-800 dark:text-white">Travel preferences</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-text">Favourite destination type</label>
                <select name="destinationType" value={prefs.destinationType} onChange={handlePrefsChange} className="input-field">
                  <option value="">Select one</option>
                  {DESTINATION_TYPES.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-text">Budget</label>
                <select name="budget" value={prefs.budget} onChange={handlePrefsChange} className="input-field">
                  <option value="">Select one</option>
                  {BUDGETS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-text">Preferred transport</label>
                <select name="transport" value={prefs.transport} onChange={handlePrefsChange} className="input-field">
                  <option value="">Select one</option>
                  {TRANSPORTS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-text">Food preference</label>
                <select name="foodPreference" value={prefs.foodPreference} onChange={handlePrefsChange} className="input-field">
                  {FOOD_PREFS.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-text">Adventure level</label>
                <select name="adventureLevel" value={prefs.adventureLevel} onChange={handlePrefsChange} className="input-field">
                  {ADVENTURE_LEVELS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" disabled={savingPrefs} className="btn-primary">
              {savingPrefs ? "Saving..." : "Save preferences"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
