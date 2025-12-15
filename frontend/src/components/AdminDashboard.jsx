// src/components/AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import API from "../api";
import { motion } from "framer-motion";

export default function AdminDashboard({ onLogout }) {
  const [profile, setProfile] = useState(null);
  const [inputGR, setInputGR] = useState("");
  const [view, setView] = useState("pending");
  const [loading, setLoading] = useState(false);

  const [pendingStudents, setPendingStudents] = useState([]);
  const [completeStudents, setCompleteStudents] = useState([]);
  const [temporaryStudents, setTemporaryStudents] = useState([]);
  const [allStudents, setAllStudents] = useState([]);

  const [statusModalStudent, setStatusModalStudent] = useState(null);

  /* ================= PROFILE ================= */
  useEffect(() => {
    API.get("/auth/me")
      .then((res) => setProfile(res.data))
      .catch(() => onLogout());
  }, [onLogout]);

  /* ================= FETCH STUDENTS ================= */
  const fetchAllLists = async () => {
    try {
      const [pendingRes, completeRes, tempRes, allRes] = await Promise.all([
        API.get("/admin/students?completed=false"),
        API.get("/admin/students?completed=true"),
        API.get("/admin/students?completed=temporary"),
        API.get("/admin/students?completed=all"),
      ]);

      setPendingStudents(pendingRes.data);
      setCompleteStudents(completeRes.data);
      setTemporaryStudents(tempRes.data);
      setAllStudents(allRes.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load student data");
    }
  };

  useEffect(() => {
    fetchAllLists();
  }, []);

  /* ================= MARK COMPLETE ================= */
  const markComplete = () => {
    const gr = inputGR.trim();
    if (!gr) return alert("Enter GR Number");

    setLoading(true);
    API.post(`/admin/students/${gr}/complete`)
      .then(fetchAllLists)
      .catch((err) => alert(err?.response?.data?.message || "Error"))
      .finally(() => {
        setInputGR("");
        setLoading(false);
      });
  };

  /* ================= STATUS MAP ================= */
  const getSectionStatus = (s) => ({
    "Mahadbt ID": s.mahadbtId ? "Approved" : "Pending",
    "College Fee": s.collegeFeePaid >= 40000 ? "Approved" : "Pending",
    "Hostel Fee": !s.hostelMember ? "N/A" : s.hostelFeePaid >= 20000 ? "Approved" : "Pending",
    "Bus Fee": !s.busMember ? "N/A" : s.busFeePaid >= 20000 ? "Approved" : "Pending",
    "Library Dues": s.libraryDues === 0 ? "Approved" : "Pending",
    "Manual Complete": s.manualComplete ? "Yes" : "No",
  });

  /* ================= EXPORT CSV ================= */
  const exportToCsv = () => {
    const list =
      view === "pending"
        ? pendingStudents
        : view === "completed"
        ? completeStudents
        : temporaryStudents;

    if (!list.length) {
      alert("No students to export");
      return;
    }

    const header = ["Sr No", "Name", "GR Number", "Status"];
    const rows = list.map((s, i) => {
      const statusText = Object.entries(getSectionStatus(s))
        .map(([k, v]) => `${k}: ${v}`)
        .join(" | ");
      return [i + 1, s.name, s.grNumber, statusText];
    });

    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `students_${view}.csv`;
    a.click();

    URL.revokeObjectURL(url);
  };

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading…
      </div>
    );
  }

  const currentList =
    view === "pending"
      ? pendingStudents
      : view === "completed"
      ? completeStudents
      : temporaryStudents;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0f19] via-[#1a103d] to-[#3e0d45] text-white p-6">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* HEADER */}
        <motion.div className="p-6 bg-white/10 rounded-2xl flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold">Welcome, {profile.name}</h2>
            <p className="text-gray-300">Admin ID: {profile.username}</p>
          </div>
          <button onClick={onLogout} className="bg-red-500 px-5 py-2 rounded-xl">
            Logout
          </button>
        </motion.div>

        {/* MARK COMPLETE */}
        <div className="flex gap-4">
          <input
            value={inputGR}
            onChange={(e) => setInputGR(e.target.value)}
            placeholder="Enter GR Number"
            className="px-4 py-2 rounded-xl bg-white/20"
          />
          <button onClick={markComplete} className="bg-green-500 px-6 py-2 rounded-xl">
            Mark Complete
          </button>
        </div>

        {/* TABS + EXPORT */}
        <div className="flex justify-between items-center">
          <div className="flex gap-3">
            {["pending", "completed", "temporary"].map((t) => (
              <button
                key={t}
                onClick={() => setView(t)}
                className={`px-4 py-2 rounded-full ${
                  view === t ? "bg-white text-black" : "border border-white/30"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            onClick={exportToCsv}
            className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-xl"
          >
            Export CSV
          </button>
        </div>

        {/* TABLE */}
        <div className="bg-white/10 rounded-2xl p-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-gray-300">
              <tr>
                <th>Sr</th>
                <th>Name</th>
                <th>GR</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {currentList.map((s, i) => (
                <tr key={s.grNumber} className="border-t border-gray-600">
                  <td>{i + 1}</td>
                  <td>{s.name}</td>
                  <td>{s.grNumber}</td>
                  <td>
                    <button
                      onClick={() => setStatusModalStudent(s)}
                      className="bg-blue-500 px-3 py-1 rounded-lg"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* STATUS MODAL */}
        {statusModalStudent && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
            <div className="bg-white text-black p-6 rounded-2xl w-full max-w-md relative">
              <button
                onClick={() => setStatusModalStudent(null)}
                className="absolute top-3 right-3 text-red-500"
              >
                ✕
              </button>
              <h3 className="text-xl font-bold mb-4">
                {statusModalStudent.name}
              </h3>
              <ul className="space-y-2">
                {Object.entries(getSectionStatus(statusModalStudent)).map(
                  ([k, v]) => (
                    <li key={k} className="flex justify-between">
                      <span>{k}</span>
                      <span className="font-semibold">{v}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
