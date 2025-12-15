// src/components/StudentDashboard.jsx
import React, { useState, useEffect, useCallback } from "react";
import API from "../api";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import { FiLogOut, FiCheckCircle, FiClock, FiExternalLink } from "react-icons/fi";
import { GiProgression } from "react-icons/gi";

/* -------------------------
   Announcement ticker (glass + marquee)
   ------------------------- */
const AnnouncementTicker = () => (
  <div className="w-full overflow-hidden">
    <style>{`
      @keyframes glassMarquee {
        0% { transform: translateX(100%); }
        100% { transform: translateX(-100%); }
      }
    `}</style>
    <div className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white/95 shadow-sm">
      <div
        className="whitespace-nowrap py-2 px-4"
        style={{ display: "inline-block" }}
      >
        <div
          className="inline-block animate-[glassMarquee_22s_linear_infinite]"
          style={{ willChange: "transform" }}
        >
          <span className="mx-8 font-medium">📢 Last date to fill exam form: 31 May 2025</span>
          <span className="mx-8 font-medium">📢 Submit library clearance: 25 May 2025</span>
          <span className="mx-8 font-medium">📢 Upload project report before 28 May 2025</span>
        </div>
      </div>
    </div>
  </div>
);

/* -------------------------
   Circular Progress component
   ------------------------- */
const CircularProgress = ({ percent = 0, size = 140, stroke = 12 }) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percent / 100);

  return (
    <div className="relative w-[140px] h-[140px]">
      <svg width={size} height={size} className="absolute top-0 left-0">
        <defs>
          <linearGradient id="progGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={stroke}
          fill="none"
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#progGrad)"
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-800 ease-out"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-2xl font-bold text-white drop-shadow">{percent}%</div>
        <div className="text-xs text-white/80 mt-1">Clearance</div>
      </div>
    </div>
  );
};

/* -------------------------
   Skeleton Item for loading
   ------------------------- */
const Skeleton = ({ className = "" }) => (
  <div className={`bg-white/10 animate-pulse rounded ${className}`} />
);

/* -------------------------
   Main Dashboard
   ------------------------- */
export default function StudentDashboard({ onLogout }) {
  const [profile, setProfile] = useState(null);
  const [statuses, setStatuses] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Wrap onLogout to keep stable identity (optional)
  const safeLogout = useCallback(() => {
    toast.success("Logged out");
    onLogout();
  }, [onLogout]);

  // Fetch profile
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    API.get("/auth/me")
      .then((res) => {
        if (!mounted) return;
        setProfile(res.data);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Session expired. Redirecting to login.");
        safeLogout();
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [safeLogout]);

  // Fetch statuses (once profile available)
  useEffect(() => {
    if (!profile) return;
    let mounted = true;
    setLoading(true);
    API.get("/student/status")
      .then((res) => {
        if (!mounted) return;
        setStatuses(res.data);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load clearance status.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [profile]);

  // Manual refresh action
  const handleRefresh = async () => {
    if (!profile) return;
    setRefreshing(true);
    try {
      const res = await API.get("/student/status");
      setStatuses(res.data);
      toast.success("Statuses refreshed");
    } catch (err) {
      console.error(err);
      toast.error("Refresh failed");
    } finally {
      setRefreshing(false);
    }
  };

  // Loading state
  if (loading && !profile && !statuses) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
        <div className="text-lg">Loading dashboard…</div>
      </div>
    );
  }

  // Safety: when statuses absent set to empty array
  const deptStatuses = statuses || [];

  // Compute progress
  const completedCount = deptStatuses.filter((s) => s.completed).length;
  const percentage = deptStatuses.length ? Math.round((completedCount / deptStatuses.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
      <Toaster position="top-right" />

      {/* Announcement */}
      <AnnouncementTicker />

      {/* Page header */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-extrabold">Student Dashboard</h1>
            <p className="text-sm text-white/80 mt-1">No-Dues & Clearance status overview</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition flex items-center gap-2 text-sm"
            >
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>

            <button
              onClick={safeLogout}
              className="px-4 py-2 rounded-full bg-red-500 hover:bg-red-600 transition flex items-center gap-2"
            >
              <FiLogOut /> Logout
            </button>
          </div>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-6 pb-12 space-y-8">

        {/* Top cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile card */}
          <motion.div
            whileHover={{ translateY: -6 }}
            className="p-6 bg-white/6 backdrop-blur rounded-2xl border border-white/10 shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg font-bold shadow-lg">
                {profile?.name ? profile.name.charAt(0).toUpperCase() : "S"}
              </div>
              <div>
                <h2 className="text-xl font-bold">{profile?.name || "Student"}</h2>
                <p className="text-sm text-white/80 mt-1">{profile?.department || "Department not set"}</p>
                <div className="mt-3 text-sm text-white/80">
                  <div><strong>GR:</strong> {profile?.grNumber || "-"}</div>
                  {profile?.mahadbtId && <div><strong>MahaDBT:</strong> {profile.mahadbtId}</div>}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <button
                onClick={() => toast.success("Message sent to support (demo)")}
                className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 transition text-sm"
              >
                Contact Support
              </button>
              <button
                onClick={() => toast("Profile exported", { icon: "📤" })}
                className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 transition text-sm"
              >
                Export Profile
              </button>
            </div>
          </motion.div>

          {/* Progress card */}
          <motion.div whileHover={{ translateY: -6 }} className="p-6 bg-white/6 backdrop-blur rounded-2xl border border-white/10 shadow-lg flex items-center justify-around">
            <div className="flex flex-col items-center gap-4">
              <CircularProgress percent={percentage} />
              <div className="text-sm text-white/80 mt-1">Departments completed: <span className="text-white font-semibold">{completedCount}/{deptStatuses.length}</span></div>
            </div>
          </motion.div>

          {/* Quick stats */}
          <motion.div whileHover={{ translateY: -6 }} className="p-6 bg-white/6 backdrop-blur rounded-2xl border border-white/10 shadow-lg">
            <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
            <div className="grid grid-cols-1 gap-3">
              <button className="w-full px-4 py-3 rounded-md bg-gradient-to-r from-purple-500 to-pink-500 flex items-center gap-3">
                <GiProgression /> Track Clearance
              </button>
              <a
                href="https://tkietonline.in/tkiet_mis/tkiet_w22/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-block text-center px-4 py-3 rounded-md bg-white/10 hover:bg-white/20 transition"
              >
                Exam Form Link
              </a>
              <button className="w-full px-4 py-3 rounded-md bg-white/10 hover:bg-white/20 transition" onClick={() => toast("Feature coming soon")}>
                Download Clearance PDF
              </button>
            </div>
          </motion.div>
        </div>

        {/* Departments grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {deptStatuses.length === 0 ? (
            <div className="p-6 bg-white/6 rounded-2xl border border-white/10 text-center">
              No departments found.
            </div>
          ) : (
            deptStatuses.map((dept, idx) => (
              <motion.div
                key={dept._id || idx}
                whileHover={{ scale: 1.02 }}
                className="p-5 bg-white/6 rounded-2xl border border-white/10 shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold">{dept.department}</h4>
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${dept.completed ? "bg-emerald-500" : "bg-rose-500"}`}>
                      {dept.completed ? "Completed" : "Pending"}
                    </div>
                  </div>

                  <p className="text-sm text-white/75 mt-2">
                    {dept.description || "Department verification & dues clearance."}
                  </p>

                  <div className="mt-4 flex items-center gap-3 text-sm">
                    <div className="text-white/80">
                      <FiClock className="inline mr-2" /> {dept.lastUpdated ? new Date(dept.lastUpdated).toLocaleDateString() : "—"}
                    </div>
                    <div className="text-white/80">
                      <FiCheckCircle className="inline mr-2" /> {dept.remarks || "No remarks"}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  {dept.linkText === "-" ? (
                    <span className="text-gray-400">No action</span>
                  ) : (
                    <a
                      href={dept.linkText.toLowerCase() === "pay" ? "https://tkiet.institutesync.com/app/login" : dept.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 transition"
                    >
                      <FiExternalLink /> {dept.linkText}
                    </a>
                  )}

                  {/* small indicator */}
                  <div className={`text-xs px-2 py-1 rounded ${dept.completed ? "bg-white/10 text-white" : "bg-white/6 text-white/80"}`}>
                    {dept.completed ? "Verified" : "Action needed"}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
