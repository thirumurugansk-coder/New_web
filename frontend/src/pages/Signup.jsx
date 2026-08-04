import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Compass, Mail, Lock, User, Eye, EyeOff, Check, X, ShieldCheck, RefreshCw, ExternalLink } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import { sendEmailOTP, verifyEmailOTP } from "../services/authService";
import HeroBackgroundSlideshow from "../components/HeroBackgroundSlideshow";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

const getPasswordChecks = (password) => ({
  length: password.length >= 8,
  upper: /[A-Z]/.test(password),
  lower: /[a-z]/.test(password),
  number: /\d/.test(password),
});

const strengthLabel = (score) => {
  if (score <= 1) return { label: "Weak", color: "bg-red-400" };
  if (score <= 3) return { label: "Fair", color: "bg-sand-300" };
  return { label: "Strong", color: "bg-lagoon-500" };
};

const Signup = () => {
  const { register, loginWithGoogle } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const googleBtnRef = useRef(null);

  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // OTP Modal State for Standard Signup
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [otpPreviewUrl, setOtpPreviewUrl] = useState("");
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);
  const otpInputsRef = useRef([]);

  // Google Modal State
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleModalForm, setGoogleModalForm] = useState({ email: "", name: "" });

  // State for Google OTP Verification Modal
  const [showGoogleOtpModal, setShowGoogleOtpModal] = useState(false);
  const [googleOtpDigits, setGoogleOtpDigits] = useState(["", "", "", "", "", ""]);
  const [googleOtpPreviewUrl, setGoogleOtpPreviewUrl] = useState("");
  const [sendingGoogleOtp, setSendingGoogleOtp] = useState(false);
  const [verifyingGoogleOtp, setVerifyingGoogleOtp] = useState(false);
  const [googleResendCountdown, setGoogleResendCountdown] = useState(0);
  const googleOtpInputsRef = useRef([]);

  const checks = getPasswordChecks(form.password);
  const score = Object.values(checks).filter(Boolean).length;
  const { label, color } = strengthLabel(score);
  const emailValid = form.email === "" || EMAIL_REGEX.test(form.email);

  // Resend Countdown Timers
  useEffect(() => {
    let timer;
    if (resendCountdown > 0) {
      timer = setInterval(() => setResendCountdown((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [resendCountdown]);

  useEffect(() => {
    let timer;
    if (googleResendCountdown > 0) {
      timer = setInterval(() => setGoogleResendCountdown((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [googleResendCountdown]);

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const isConfigured = clientId && !clientId.includes("your_google_client_id");

    if (window.google && isConfigured && googleBtnRef.current) {
      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: async (response) => {
            try {
              setLoading(true);
              await loginWithGoogle(response.credential);
              showToast("Account created with Google!", "success");
              navigate("/dashboard");
            } catch (err) {
              showToast(err.response?.data?.message || "Google sign-in failed", "error");
            } finally {
              setLoading(false);
            }
          },
        });
        window.google.accounts.id.renderButton(googleBtnRef.current, {
          theme: "outline",
          size: "large",
          width: 320,
          shape: "pill",
          text: "signup_with",
        });
      } catch (err) {
        console.error("Google button error:", err);
      }
    }
  }, [loginWithGoogle, navigate, showToast]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Step 1: Initiate Standard Signup & Request OTP
  const handleInitiateSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!EMAIL_REGEX.test(form.email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (score < 4) {
      setError("Password must include uppercase, lowercase, a number, and be at least 8 characters");
      return;
    }

    try {
      setSendingOtp(true);
      const res = await sendEmailOTP(form.email);
      if (res.previewUrl) {
        setOtpPreviewUrl(res.previewUrl);
      }
      showToast(`📩 Verification OTP sent to ${form.email}!`, "success");
      setShowOtpModal(true);
      setResendCountdown(60);
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to send OTP. Please try again.";
      setError(msg);
      showToast(msg, "error");
    } finally {
      setSendingOtp(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCountdown > 0) return;
    try {
      setSendingOtp(true);
      const res = await sendEmailOTP(form.email);
      if (res.previewUrl) {
        setOtpPreviewUrl(res.previewUrl);
      }
      showToast(`📩 New OTP sent!`, "success");
      setResendCountdown(60);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to resend OTP", "error");
    } finally {
      setSendingOtp(false);
    }
  };

  const handleOtpPaste = (e, setTargetDigits, inputRefs) => {
    const paste = e.clipboardData.getData("text").trim();
    if (/^\d{6}$/.test(paste)) {
      e.preventDefault();
      const digits = paste.split("");
      setTargetDigits(digits);
      inputRefs.current[5]?.focus();
    }
  };

  const handleOtpDigitChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    if (value.length > 1 && /^\d{6}$/.test(value)) {
      const digits = value.slice(0, 6).split("");
      setOtpDigits(digits);
      otpInputsRef.current[5]?.focus();
      return;
    }
    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1);
    setOtpDigits(newDigits);

    if (value && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  // Step 2: Verify OTP & Create Account
  const handleVerifyOtpAndRegister = async (e) => {
    e.preventDefault();
    const fullOtp = otpDigits.join("");
    if (fullOtp.length !== 6) {
      showToast("Please enter the complete 6-digit OTP code", "error");
      return;
    }

    try {
      setVerifyingOtp(true);
      await verifyEmailOTP(form.email, fullOtp);
      showToast("Email verified successfully! Creating account...", "success");

      await register(form);
      setShowOtpModal(false);
      showToast("Account created! Welcome to TourSafe AI.", "success");
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "OTP verification failed. Please try again.";
      showToast(msg, "error");
    } finally {
      setVerifyingOtp(false);
    }
  };

  // Google Modal Handlers
  const handleGoogleClick = () => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const isConfigured = clientId && !clientId.includes("your_google_client_id");
    if (window.google && isConfigured) {
      window.google.accounts.id.prompt();
    } else {
      setShowGoogleModal(true);
    }
  };

  // Step 1: Initiate Google Sign Up & Send OTP to Gmail ID
  const handleInitiateGoogleSignup = async (e) => {
    e.preventDefault();
    const cleanEmail = googleModalForm.email.trim();

    if (!cleanEmail || !cleanEmail.includes("@")) {
      showToast("Please enter a valid Google Gmail address", "error");
      return;
    }

    try {
      setSendingGoogleOtp(true);
      const res = await sendEmailOTP(cleanEmail);
      if (res.previewUrl) {
        setGoogleOtpPreviewUrl(res.previewUrl);
      }
      setShowGoogleModal(false);
      setShowGoogleOtpModal(true);
      setGoogleResendCountdown(60);
      showToast(`📩 Verification OTP sent to your Google Gmail (${cleanEmail})!`, "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to send OTP to Google email", "error");
    } finally {
      setSendingGoogleOtp(false);
    }
  };

  const handleResendGoogleOtp = async () => {
    if (googleResendCountdown > 0) return;
    try {
      setSendingGoogleOtp(true);
      const res = await sendEmailOTP(googleModalForm.email);
      if (res.previewUrl) {
        setGoogleOtpPreviewUrl(res.previewUrl);
      }
      showToast(`📩 New OTP sent to Google Gmail!`, "success");
      setGoogleResendCountdown(60);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to resend OTP", "error");
    } finally {
      setSendingGoogleOtp(false);
    }
  };

  const handleGoogleOtpDigitChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...googleOtpDigits];
    newDigits[index] = value.slice(-1);
    setGoogleOtpDigits(newDigits);

    if (value && index < 5) {
      googleOtpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleGoogleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !googleOtpDigits[index] && index > 0) {
      googleOtpInputsRef.current[index - 1]?.focus();
    }
  };

  // Step 2: Verify Google OTP and complete registration
  const handleVerifyGoogleOtpAndSignup = async (e) => {
    e.preventDefault();
    const fullOtp = googleOtpDigits.join("");
    if (fullOtp.length !== 6) {
      showToast("Please enter the complete 6-digit OTP code", "error");
      return;
    }

    const cleanEmail = googleModalForm.email.trim();
    const cleanName = googleModalForm.name.trim();

    try {
      setVerifyingGoogleOtp(true);
      await verifyEmailOTP(cleanEmail, fullOtp);
      showToast("Google email verified successfully! Creating account...", "success");

      await loginWithGoogle({
        sub: "google_user_" + Date.now(),
        email: cleanEmail.toLowerCase(),
        name: cleanName || cleanEmail.split("@")[0],
        picture: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      });

      setShowGoogleOtpModal(false);
      showToast(`Account created with verified Google account (${cleanEmail})!`, "success");
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "OTP verification failed. Please try again.";
      showToast(msg, "error");
    } finally {
      setVerifyingGoogleOtp(false);
    }
  };

  const CheckItem = ({ ok, label: text }) => (
    <span className={`flex items-center gap-1 text-xs ${ok ? "text-lagoon-400" : "text-slate-500"}`}>
      {ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />} {text}
    </span>
  );

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 overflow-hidden">
      <HeroBackgroundSlideshow overlayOpacity="bg-slate-950/75" />

      <div className="relative z-10 w-full max-w-md animate-fadeUp rounded-3xl bg-slate-900/90 border border-white/20 p-8 shadow-2xl backdrop-blur-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2 text-ocean-400">
          <Compass className="h-7 w-7 text-lagoon-400" />
          <span className="font-display text-xl font-bold text-white">TourSafe AI</span>
        </Link>
        <h1 className="text-center text-2xl font-bold text-white">Create Your Account</h1>
        <p className="mb-6 text-center text-sm text-slate-400">Plan safer, smarter trips in minutes.</p>

        {error && (
          <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleInitiateSignup} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">Full name</label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Jordan Lee"
                className="w-full rounded-2xl border border-white/10 bg-slate-950 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-ocean-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">Email address</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full rounded-2xl border border-white/10 bg-slate-950 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-ocean-500 ${
                  !emailValid ? "!border-red-400" : ""
                }`}
              />
            </div>
            {!emailValid && <p className="mt-1 text-xs text-red-400">Enter a valid email address</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                className="w-full rounded-2xl border border-white/10 bg-slate-950 pl-10 pr-10 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-ocean-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {form.password && (
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full ${color} transition-all`}
                    style={{ width: `${(score / 4) * 100}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{label}</span>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <CheckItem ok={checks.length} label="8+ chars" />
                  <CheckItem ok={checks.upper} label="Uppercase" />
                  <CheckItem ok={checks.lower} label="Lowercase" />
                  <CheckItem ok={checks.number} label="Number" />
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">Confirm password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                required
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className="w-full rounded-2xl border border-white/10 bg-slate-950 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-ocean-500"
              />
            </div>
            {form.confirmPassword && form.confirmPassword !== form.password && (
              <p className="mt-1 text-xs text-red-400">Passwords do not match</p>
            )}
          </div>

          <button
            type="submit"
            disabled={sendingOtp || loading}
            className="w-full rounded-2xl bg-gradient-to-r from-ocean-500 to-lagoon-500 py-3 text-sm font-bold text-white shadow-lg transition hover:from-ocean-400 hover:to-lagoon-400 active:scale-95 disabled:opacity-50"
          >
            {sendingOtp ? "Sending Verification OTP..." : "Send OTP & Verify Email"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-slate-500 font-medium">OR</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        {import.meta.env.VITE_GOOGLE_CLIENT_ID &&
        !import.meta.env.VITE_GOOGLE_CLIENT_ID.includes("your_google_client_id") ? (
          <div className="flex justify-center" ref={googleBtnRef} />
        ) : (
          <button
            type="button"
            onClick={handleGoogleClick}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-white/10 active:scale-95 disabled:opacity-50"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.14C3.26 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.59H1.29C.47 8.23 0 10.06 0 12s.47 3.77 1.29 5.41l3.99-3.14z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z"
              />
            </svg>
            Sign up with Google
          </button>
        )}

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-ocean-400 hover:underline">
            Log in
          </Link>
        </p>
      </div>

      {/* STANDARD EMAIL OTP VERIFICATION MODAL */}
      {showOtpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-fadeUp">
          <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-slate-900 p-6 shadow-2xl space-y-5 text-center">
            <button
              onClick={() => setShowOtpModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-lagoon-500/20 text-lagoon-400">
              <ShieldCheck className="h-8 w-8" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">Verify Your Email</h3>
              <p className="text-xs text-slate-300 mt-1">
                Enter the confidential 6-digit OTP code sent to <span className="font-bold text-lagoon-300">{form.email}</span>
              </p>
            </div>

            {otpPreviewUrl && (
              <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-3 text-center">
                <a
                  href={otpPreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-500/20 px-3 py-1.5 text-xs font-semibold text-sky-200 border border-sky-500/30 transition hover:bg-sky-500/30"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-sky-300" /> Open Web Email Inbox Preview
                </a>
              </div>
            )}

            <form onSubmit={handleVerifyOtpAndRegister} className="space-y-5">
              <div className="flex justify-center gap-2">
                {otpDigits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (otpInputsRef.current[index] = el)}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className="h-12 w-12 rounded-xl border border-white/20 bg-slate-950 text-center text-xl font-bold text-white outline-none transition focus:border-lagoon-400 focus:ring-2 focus:ring-lagoon-400/30"
                  />
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 px-2">
                <span>Didn't receive the code?</span>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resendCountdown > 0 || sendingOtp}
                  className="flex items-center gap-1 font-semibold text-lagoon-400 hover:underline disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${sendingOtp ? "animate-spin" : ""}`} />
                  {resendCountdown > 0 ? `Resend in ${resendCountdown}s` : "Resend OTP"}
                </button>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowOtpModal(false)}
                  className="w-1/2 rounded-2xl border border-white/15 bg-white/5 py-3 text-xs font-bold text-slate-300 hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={verifyingOtp}
                  className="w-1/2 rounded-2xl bg-gradient-to-r from-ocean-500 to-lagoon-500 py-3 text-xs font-bold text-white hover:from-ocean-400 hover:to-lagoon-400 disabled:opacity-50 shadow-lg"
                >
                  {verifyingOtp ? "Verifying..." : "Verify & Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STEP 1: GOOGLE GMAIL ID SELECTION MODAL */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md animate-fadeUp">
          <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-slate-900 p-6 shadow-2xl space-y-5">
            <button
              onClick={() => setShowGoogleModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <svg className="h-8 w-8" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.59H1.29C.47 8.23 0 10.06 0 12s.47 3.77 1.29 5.41l3.99-3.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <div>
                <h3 className="text-lg font-bold text-white">Sign up with Google</h3>
                <p className="text-xs text-slate-400">Enter your Gmail ID to send verification OTP.</p>
              </div>
            </div>

            <form onSubmit={handleInitiateGoogleSignup} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">Google Gmail Address</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={googleModalForm.email}
                    onChange={(e) => setGoogleModalForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="your.email@gmail.com"
                    className="w-full rounded-2xl border border-white/10 bg-slate-950 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-ocean-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">Full Name (Optional)</label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={googleModalForm.name}
                    onChange={(e) => setGoogleModalForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full rounded-2xl border border-white/10 bg-slate-950 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-ocean-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowGoogleModal(false)}
                  className="w-1/2 rounded-2xl border border-white/15 bg-white/5 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={sendingGoogleOtp}
                  className="w-1/2 rounded-2xl bg-gradient-to-r from-ocean-500 to-lagoon-500 py-2.5 text-xs font-bold text-white hover:from-ocean-400 hover:to-lagoon-400 disabled:opacity-50 shadow-md"
                >
                  {sendingGoogleOtp ? "Sending OTP..." : "Send OTP & Continue"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STEP 2: GOOGLE GMAIL OTP VERIFICATION MODAL */}
      {showGoogleOtpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-fadeUp">
          <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-slate-900 p-6 shadow-2xl space-y-5 text-center">
            <button
              onClick={() => setShowGoogleOtpModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-lagoon-500/20 text-lagoon-400">
              <ShieldCheck className="h-8 w-8" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">Verify Google Gmail OTP</h3>
              <p className="text-xs text-slate-300 mt-1">
                Enter the 6-digit confidential OTP code sent to your Google Gmail <span className="font-bold text-lagoon-300">{googleModalForm.email}</span>
              </p>
            </div>

            {googleOtpPreviewUrl && (
              <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-3 text-center">
                <a
                  href={googleOtpPreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-500/20 px-3 py-1.5 text-xs font-semibold text-sky-200 border border-sky-500/30 transition hover:bg-sky-500/30"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-sky-300" /> Open Web Email Inbox Preview
                </a>
              </div>
            )}

            <form onSubmit={handleVerifyGoogleOtpAndSignup} className="space-y-5">
              <div className="flex justify-center gap-2">
                {googleOtpDigits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (googleOtpInputsRef.current[index] = el)}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleGoogleOtpDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleGoogleOtpKeyDown(index, e)}
                    className="h-12 w-12 rounded-xl border border-white/20 bg-slate-950 text-center text-xl font-bold text-white outline-none transition focus:border-lagoon-400 focus:ring-2 focus:ring-lagoon-400/30"
                  />
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 px-2">
                <span>Didn't receive the code?</span>
                <button
                  type="button"
                  onClick={handleResendGoogleOtp}
                  disabled={googleResendCountdown > 0 || sendingGoogleOtp}
                  className="flex items-center gap-1 font-semibold text-lagoon-400 hover:underline disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${sendingGoogleOtp ? "animate-spin" : ""}`} />
                  {googleResendCountdown > 0 ? `Resend in ${googleResendCountdown}s` : "Resend OTP"}
                </button>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowGoogleOtpModal(false)}
                  className="w-1/2 rounded-2xl border border-white/15 bg-white/5 py-3 text-xs font-bold text-slate-300 hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={verifyingGoogleOtp}
                  className="w-1/2 rounded-2xl bg-gradient-to-r from-ocean-500 to-lagoon-500 py-3 text-xs font-bold text-white hover:from-ocean-400 hover:to-lagoon-400 disabled:opacity-50 shadow-lg"
                >
                  {verifyingGoogleOtp ? "Verifying..." : "Verify OTP & Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Signup;
