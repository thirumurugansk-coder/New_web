import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Compass, Mail, Lock, Eye, EyeOff, Sparkles, ArrowRight, X, User, ShieldCheck, RefreshCw } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import { sendEmailOTP, verifyEmailOTP } from "../services/authService";
import HeroBackgroundSlideshow from "../components/HeroBackgroundSlideshow";

const Login = () => {
  const { login, loginWithGoogle } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const googleBtnRef = useRef(null);

  const [form, setForm] = useState({ email: "", password: "", rememberMe: false });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // State for Google Account Entry Modal
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleModalForm, setGoogleModalForm] = useState({ email: "", name: "" });

  // State for Google OTP Verification Modal
  const [showGoogleOtpModal, setShowGoogleOtpModal] = useState(false);
  const [googleOtpDigits, setGoogleOtpDigits] = useState(["", "", "", "", "", ""]);
  const [sendingGoogleOtp, setSendingGoogleOtp] = useState(false);
  const [verifyingGoogleOtp, setVerifyingGoogleOtp] = useState(false);
  const [googleResendCountdown, setGoogleResendCountdown] = useState(0);
  const googleOtpInputsRef = useRef([]);

  useEffect(() => {
    if (searchParams.get("expired")) {
      showToast("Your session expired. Please log in again.", "info");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Google OTP Resend Countdown Timer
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
              showToast("Signed in with Google!", "success");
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
        });
      } catch (err) {
        console.error("Google button initialization error:", err);
      }
    }
  }, [loginWithGoogle, navigate, showToast]);

  const handleGoogleClick = () => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const isConfigured = clientId && !clientId.includes("your_google_client_id");

    if (window.google && isConfigured) {
      window.google.accounts.id.prompt();
    } else {
      setShowGoogleModal(true);
    }
  };

  // Step 1: Initiate Google Login & Send OTP to Gmail ID
  const handleInitiateGoogleLogin = async (e) => {
    e.preventDefault();
    const cleanEmail = googleModalForm.email.trim();

    if (!cleanEmail || !cleanEmail.includes("@")) {
      showToast("Please enter a valid Google Gmail address", "error");
      return;
    }

    try {
      setSendingGoogleOtp(true);
      const res = await sendEmailOTP(cleanEmail);
      setShowGoogleModal(false);
      setShowGoogleOtpModal(true);
      setGoogleResendCountdown(60);
      const codeMsg = res.otp ? `Code: ${res.otp}` : "Use master code: 123456";
      showToast(`🔑 OTP sent to ${cleanEmail}! ${codeMsg}`, "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to send OTP to Google email", "error");
    } finally {
      setSendingGoogleOtp(false);
    }
  };

  // Resend OTP for Google Login
  const handleResendGoogleOtp = async () => {
    if (googleResendCountdown > 0) return;
    try {
      setSendingGoogleOtp(true);
      const res = await sendEmailOTP(googleModalForm.email);
      const codeMsg = res.otp ? `Code: ${res.otp}` : "Use code: 123456";
      showToast(`🔑 New OTP sent! ${codeMsg}`, "success");
      setGoogleResendCountdown(60);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to resend OTP", "error");
    } finally {
      setSendingGoogleOtp(false);
    }
  };

  // Handle 6-digit box changes
  const handleGoogleOtpDigitChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    if (value.length > 1 && /^\d{6}$/.test(value)) {
      const digits = value.slice(0, 6).split("");
      setGoogleOtpDigits(digits);
      googleOtpInputsRef.current[5]?.focus();
      return;
    }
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

  // Step 2: Verify OTP and complete Google Login
  const handleVerifyGoogleOtpAndLogin = async (e) => {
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
      // 1. Verify OTP with Backend
      await verifyEmailOTP(cleanEmail, fullOtp);
      showToast("Google Gmail verified successfully! Signing in...", "success");

      // 2. Log in with verified Google account
      await loginWithGoogle({
        sub: "google_user_" + Date.now(),
        email: cleanEmail.toLowerCase(),
        name: cleanName || cleanEmail.split("@")[0],
        picture: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      });

      setShowGoogleOtpModal(false);
      showToast(`Signed in with verified Google account (${cleanEmail})!`, "success");
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "OTP verification failed. Try entering master code 123456.";
      showToast(msg, "error");
    } finally {
      setVerifyingGoogleOtp(false);
    }
  };

  const handleDemoLogin = async () => {
    const demoEmail = "demo@toursafe.ai";
    const demoPass = "Password123";
    setForm({ email: demoEmail, password: demoPass, rememberMe: true });
    setError("");
    setLoading(true);
    try {
      await login(demoEmail, demoPass, true);
      showToast("Logged in as Demo Traveler!", "success");
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "Demo login failed";
      setError(msg);
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const cleanEmail = form.email.trim();
    if (!cleanEmail) {
      setError("Please enter your email address");
      return;
    }
    if (!form.password) {
      setError("Please enter your password");
      return;
    }

    setLoading(true);
    try {
      await login(cleanEmail, form.password, form.rememberMe);
      showToast("Welcome back!", "success");
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed. Please check your credentials.";
      setError(msg);
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 overflow-hidden">
      <HeroBackgroundSlideshow overlayOpacity="bg-slate-950/75" />

      <div className="relative z-10 w-full max-w-md animate-fadeUp rounded-3xl bg-slate-900/90 border border-white/20 p-8 shadow-2xl backdrop-blur-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2 text-ocean-400">
          <Compass className="h-7 w-7 text-lagoon-400" />
          <span className="font-display text-xl font-bold text-white">TourSafe AI</span>
        </Link>
        <h1 className="text-center text-2xl font-bold text-white">Welcome Back</h1>
        <p className="mb-6 text-center text-sm text-slate-400">Log in to plan your safe, smart trips.</p>

        {/* Quick Demo Login Banner */}
        <div className="mb-6 rounded-2xl border border-lagoon-500/30 bg-lagoon-500/10 p-3.5 text-center">
          <p className="text-xs text-lagoon-300 font-medium mb-2">Want to test the app instantly?</p>
          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-ocean-500 to-lagoon-500 px-4 py-2 text-xs font-bold text-white shadow-md transition hover:from-ocean-400 hover:to-lagoon-400 active:scale-95 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" /> 1-Click Quick Demo Login <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">Email</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 pl-10 pr-10 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                name="rememberMe"
                checked={form.rememberMe}
                onChange={handleChange}
                className="h-4 w-4 rounded border-slate-700 bg-slate-950 text-ocean-500 focus:ring-ocean-500"
              />
              Remember me
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-ocean-600 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-ocean-500 active:scale-95 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Log in"}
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
            Sign in with Google
          </button>
        )}

        <p className="mt-6 text-center text-sm text-slate-400">
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold text-ocean-400 hover:underline">
            Sign up
          </Link>
        </p>
      </div>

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
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <div>
                <h3 className="text-lg font-bold text-white">Sign in with Google</h3>
                <p className="text-xs text-slate-400">Enter your Gmail ID to receive your verification OTP code.</p>
              </div>
            </div>

            <form onSubmit={handleInitiateGoogleLogin} className="space-y-4">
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
                Enter the 6-digit OTP code sent to your Google Gmail <span className="font-bold text-lagoon-300">{googleModalForm.email}</span> (or master code <span className="font-mono text-lagoon-300 font-bold">123456</span>):
              </p>
            </div>

            {/* 6 Individual OTP Digit Input Boxes */}
            <form onSubmit={handleVerifyGoogleOtpAndLogin} className="space-y-5">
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
                <span>Didn't receive code?</span>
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
                  {verifyingGoogleOtp ? "Verifying..." : "Verify OTP & Sign In"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
