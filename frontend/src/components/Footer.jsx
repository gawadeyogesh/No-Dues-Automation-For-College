import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShowButton(true);
      else setShowButton(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-gradient-to-t from-indigo-950 via-purple-950 to-pink-900 text-white pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-12 text-sm">

          {/* Brand / About */}
          <div>
            <h3 className="text-xl font-semibold mb-4">TKIET Smart Clearance System</h3>
            <p className="text-gray-300 leading-relaxed">
              A modern digital platform to manage No-Dues, approvals, alumni clearances,
              workflows, security, and real-time tracking for students and departments.
            </p>

            <div className="flex space-x-5 mt-4">
              <a href="#" className="text-gray-300 hover:text-white text-xl"><FaGithub /></a>
              <a href="#" className="text-gray-300 hover:text-white text-xl"><FaLinkedin /></a>
              <a href="#" className="text-gray-300 hover:text-white text-xl"><FaInstagram /></a>
            </div>
          </div>

          {/* Student Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Student Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white">Apply for No-Dues</a></li>
              <li><a href="#" className="hover:text-white">Track Clearance Status</a></li>
              <li><a href="#" className="hover:text-white">Upload Documents</a></li>
              <li><a href="#" className="hover:text-white">Department Approval Flow</a></li>
              <li><a href="#" className="hover:text-white">Frequently Asked Questions</a></li>
              <li><a href="#" className="hover:text-white">Download No-Dues PDF</a></li>
              <li><a href="#" className="hover:text-white">Hall Ticket Blocklist Checker</a></li>
            </ul>
          </div>

          {/* College Departments */}
          <div>
            <h3 className="text-lg font-semibold mb-4">College Departments</h3>
            <ul className="space-y-2 text-gray-300">
              <li>💻 Computer Science</li>
              <li>💾 Information Technology</li>
              <li>📡 Electronics & Telecommunication</li>
              <li>⚙️ Mechanical Engineering</li>
              <li>🏗️ Civil Engineering</li>
              <li>🔌 Electrical Engineering</li>
            </ul>
          </div>

          {/* Alumni Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Alumni Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white">Alumni Clearance Workflow</a></li>
              <li><a href="#" className="hover:text-white">Apply for Alumni No-Dues</a></li>
              <li><a href="#" className="hover:text-white">Certificate Request</a></li>
              <li><a href="#" className="hover:text-white">Alumni Support Desk</a></li>
            </ul>
          </div>

          {/* NEW SECTION — Committees & Cells */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Committees & Cells</h3>
            <ul className="space-y-2 text-gray-300">
              <li>🎯 Placement Cell</li>
              <li>🛡 Anti-Ragging Committee</li>
              <li>🗺 Campus Map & Directions</li>
              <li>📘 Training & Internship Cell</li>
              <li>🏛 NAAC / NBA Accreditation Links</li>
            </ul>
          </div>

          {/* Developer / Contact */}
          <div className="text-gray-300">
            <h3 className="text-lg font-semibold mb-4">Developer Info</h3>

            <img
              src="/images/Yogesh.jpg"
              alt="Developer"
              className="w-24 h-24 rounded-full object-cover border-2 border-white shadow-md mb-3"
            />

            <p className="text-white text-base font-semibold">Yogesh Gavade</p>
            <p className="text-gray-300 text-sm">Full Stack MERN Developer</p>
            <p className="text-gray-300 text-sm">NPTEL Topper (Java)</p>

            <div className="flex space-x-4 mt-3 mb-5">
              <a href="#" className="hover:text-white text-lg"><FaGithub /></a>
              <a href="#" className="hover:text-white text-lg"><FaLinkedin /></a>
              <a href="#" className="hover:text-white text-lg"><FaInstagram /></a>
            </div>

            <h4 className="text-lg font-semibold mb-2">Contact</h4>
            <p className="text-gray-300 text-sm">📍 TKIET Warananagar</p>
            <p className="text-gray-300 text-sm">📧 support@tkiet.edu</p>
            <p className="text-gray-300 text-sm">📞 +91 9876543210</p>
            <p className="text-gray-300 text-sm">🕒 Mon–Fri: 9:00 AM – 5:00 PM</p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-800 mt-10 pt-4 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} TKIET Smart Clearance System | Developed by 
          <span className="text-white"> Yogesh Gavade</span> | Built with MERN Stack
        </div>
      </footer>

      {/* Floating Scroll to Top button */}
      {showButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-pink-700 hover:bg-pink-800 p-3 rounded-full shadow-lg transition-all duration-300"
        >
          <FaArrowUp className="text-white text-xl" />
        </button>
      )}
    </>
  );
}
