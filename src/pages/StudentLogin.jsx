import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGraduationCap,
  FaBookOpen,
  FaCalendarCheck,
  FaBell,
  FaArrowRight,
  FaHome,
} from "react-icons/fa";
import API_URL from "../config";

function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Wake up backend when page opens
  useEffect(() => {
    const wakeBackend = async () => {
      try {
        await fetch(`${API_URL}/api/health`);
      } catch (err) {
        console.log("Backend wake error:", err);
      }
    };
    wakeBackend();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(`${API_URL}/api/student/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: controller.signal,
      });

      clearTimeout(timeout);
      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem("studentToken", data.token);
        localStorage.setItem("token", data.token);
        localStorage.setItem(
          "student",
          JSON.stringify(data.student || data.data)
        );
        localStorage.setItem("studentEmail", formData.email);
        navigate("/student-dashboard", { replace: true });
        return;
      }

      setError(data.message || "Invalid email or password.");
    } catch (err) {
      clearTimeout(timeout);
      if (err.name === "AbortError") {
        setError("Request timed out. Please try again.");
      } else {
        setError("Unable to connect to server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans relative overflow-hidden">
      {/* ================= AMBIENT ANIMATED BACKGROUND ================= */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Glow Orb 1 */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/30 rounded-full blur-[120px] animate-pulse" />
        {/* Glow Orb 2 */}
        <div
          className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-600/30 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: "2s" }}
        />
        {/* Glow Orb 3 */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[140px] animate-pulse"
          style={{ animationDelay: "4s" }}
        />

        {/* Subtle decorative grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] opacity-70" />
      </div>

      {/* ================= MAIN CONTAINER ================= */}
      <div className="w-full max-w-5xl relative z-10">
        <div className="backdrop-blur-2xl bg-white/95 rounded-3xl shadow-2xl border border-white/40 overflow-hidden grid md:grid-cols-12 transition-all duration-300">
          {/* ================= LEFT BRAND & SHOWCASE PANEL ================= */}
          <div className="md:col-span-5 bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle light effect on left panel */}
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-2xl pointer-events-none" />

            {/* Top Badge */}
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-blue-100 shadow-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>ACADEMIC PORTAL 2026</span>
              </div>

              {/* Animated Floating Icon */}
              <div className="mb-6 flex items-center justify-start">
                <div className="w-20 h-20 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-4xl shadow-inner shadow-white/20 transition-transform duration-500 hover:rotate-6 hover:scale-110">
                  <FaGraduationCap className="text-yellow-300 drop-shadow-md" />
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Kamalam <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-sky-200 to-indigo-100">
                  Public School
                </span>
              </h1>

              <p className="mt-3 text-blue-100/90 text-sm sm:text-base leading-relaxed">
                Your digital gateway to academic growth, grades, attendance, and announcements.
              </p>
            </div>

            {/* Feature Cards Showcase */}
            <div className="relative z-10 my-8 space-y-3">
              <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all duration-200">
                <div className="w-9 h-9 rounded-lg bg-blue-500/30 flex items-center justify-center text-blue-200 text-base">
                  <FaBookOpen />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Subjects & Homework</h4>
                  <p className="text-xs text-blue-200/80">Track lessons & class tasks</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all duration-200">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/30 flex items-center justify-center text-emerald-200 text-base">
                  <FaCalendarCheck />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Live Attendance & Marks</h4>
                  <p className="text-xs text-blue-200/80">Real-time reports & scorecards</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all duration-200">
                <div className="w-9 h-9 rounded-lg bg-amber-500/30 flex items-center justify-center text-amber-200 text-base">
                  <FaBell />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">School Notices & Events</h4>
                  <p className="text-xs text-blue-200/80">Never miss an important update</p>
                </div>
              </div>
            </div>

            {/* Bottom Quote / Badge */}
            <div className="relative z-10 border-t border-white/15 pt-4 flex items-center justify-between text-xs text-blue-200">
              <span>English • Hindi • Marathi Medium</span>
              <span className="font-semibold text-white/90">Est. 2026</span>
            </div>
          </div>

          {/* ================= RIGHT FORM PANEL ================= */}
          <div className="md:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center bg-white">
            <div className="max-w-md w-full mx-auto">
              {/* Form Header */}
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                  Student Login 👋
                </h2>
                <p className="text-gray-500 text-sm sm:text-base mt-2">
                  Welcome back! Please enter your registered credentials to access your dashboard.
                </p>
              </div>

              {/* Error Banner */}
              {error && (
                <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3 shadow-sm animate-shake">
                  <span className="text-lg">⚠️</span>
                  <div className="flex-1 font-medium">{error}</div>
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Student Email Address
                  </label>
                  <div className="relative group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                      <FaEnvelope />
                    </span>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      disabled={loading}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="student@gmail.com"
                      className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 placeholder-gray-400 text-sm sm:text-base outline-none transition-all focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 disabled:bg-gray-100"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Password
                  </label>
                  <div className="relative group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                      <FaLock />
                    </span>
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      required
                      disabled={loading}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className="w-full h-12 pl-11 pr-12 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 placeholder-gray-400 text-sm sm:text-base outline-none transition-all focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 disabled:bg-gray-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 mt-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white font-bold text-base sm:text-lg transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-indigo-500/30 active:scale-[0.99] flex items-center justify-center gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Logging in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In to Portal</span>
                      <FaArrowRight className="text-sm" />
                    </>
                  )}
                </button>
              </form>

              {/* Student Register Option */}
              <div className="mt-8 text-center text-sm text-gray-600">
                <span>New Student? </span>
                <Link
                  to="/register/student"
                  className="text-blue-600 font-bold hover:text-blue-800 transition-colors underline"
                >
                  Create an account
                </Link>
              </div>

              {/* Back to Home Link */}
              <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors"
                >
                  <FaHome />
                  <span>← Back to School Website</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentLogin;