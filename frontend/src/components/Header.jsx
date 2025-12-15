import React, { useState } from "react";

export default function Header() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <header
      className={`w-full shadow-md ${
        darkMode ? "bg-gray-900 text-white" : "bg-white"
      }`}
    >
      {/* Top Logo Row */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <img
            src="/images/tkiet-logo.png"
            alt="TKIET Logo"
            className="w-14 h-14 object-contain"
          />
          <h1 className="text-xl sm:text-2xl font-semibold">
            TKIET Institute
          </h1>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full border hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {darkMode ? "🌞" : "🌙"}
        </button>
      </div>

      {/* Banner */}
      <img
        src="/images/TKIET Header.jpg"
        alt="TKIET"
        className="w-full h-32 sm:h-40 md:h-52 object-cover"
      />

      {/* NAV BAR */}
      <nav
        className={`relative w-full py-3 px-10 flex gap-8 text-sm sm:text-base font-medium ${
          darkMode ? "bg-gray-800 text-white" : "bg-gray-100"
        }`}
      >
        {/* Home */}
        <a href="/" className="hover:text-blue-600">Home</a>

        {/* ABOUT DROPDOWN */}
        <div className="relative group">
          <button className="hover:text-blue-600">About</button>

          <div className="absolute hidden group-hover:block bg-white shadow-lg rounded mt-2 p-4 w-56 text-black">
            <a href="/vision" className="block py-1 hover:text-blue-600">
              Vision & Mission
            </a>
            <a href="/management" className="block py-1 hover:text-blue-600">
              Management
            </a>
            <a href="/faculty" className="block py-1 hover:text-blue-600">
              Faculty Details
            </a>
            <a href="/committees" className="block py-1 hover:text-blue-600">
              Anti-Ragging Committee
            </a>
            <a href="/accreditation" className="block py-1 hover:text-blue-600">
              NAAC / NBA Accreditation
            </a>
            <a href="/campus-map" className="block py-1 hover:text-blue-600">
              Campus Map & Directions
            </a>
          </div>
        </div>

        {/* DEPARTMENTS DROPDOWN */}
        <div className="relative group">
          <button className="hover:text-blue-600">Departments</button>

          {/* MEGA MENU */}
          <div className="absolute hidden group-hover:flex bg-white shadow-xl rounded mt-2 p-6 gap-10 text-black w-[650px]">

            {/* CSE */}
            <div>
              <h3 className="font-semibold mb-2 text-blue-700">CSE Department</h3>
              <ul className="space-y-1">
                <li><a href="/cse/internal" className="hover:text-blue-600">Internal Exam</a></li>
                <li><a href="/cse/unit-test" className="hover:text-blue-600">Unit Test</a></li>
                <li><a href="/cse/oral" className="hover:text-blue-600">Oral / Practical</a></li>
                <li><a href="/cse/project" className="hover:text-blue-600">Project Review</a></li>
              </ul>
            </div>

            {/* Electronics */}
            <div>
              <h3 className="font-semibold mb-2 text-blue-700">ENTC Dept</h3>
              <ul className="space-y-1">
                <li><a href="/entc/internal" className="hover:text-blue-600">Internal Exam</a></li>
                <li><a href="/entc/unit-test" className="hover:text-blue-600">Unit Test</a></li>
                <li><a href="/entc/oral" className="hover:text-blue-600">Oral / Practical</a></li>
                <li><a href="/entc/project" className="hover:text-blue-600">Mini Project Review</a></li>
              </ul>
            </div>

            {/* Mechanical */}
            <div>
              <h3 className="font-semibold mb-2 text-blue-700">Mechanical Dept</h3>
              <ul className="space-y-1">
                <li><a href="/mech/internal" className="hover:text-blue-600">Internal Exam</a></li>
                <li><a href="/mech/workshop" className="hover:text-blue-600">Workshop Assessment</a></li>
                <li><a href="/mech/practical" className="hover:text-blue-600">Practical Exam</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* ADMISSIONS DROPDOWN */}
        <div className="relative group">
          <button className="hover:text-blue-600">Admissions</button>

          <div className="absolute hidden group-hover:block bg-white shadow-lg rounded mt-2 p-4 w-56 text-black">
            <a href="/admission-process" className="block py-1 hover:text-blue-600">Admission Process</a>
            <a href="/admission-form" className="block py-1 hover:text-blue-600">Online Form</a>
            <a href="/scholarships" className="block py-1 hover:text-blue-600">Scholarships</a>
            <a href="/hostel" className="block py-1 hover:text-blue-600">Hostel Info</a>
          </div>
        </div>

        {/* CONTACT DROPDOWN */}
        <div className="relative group">
          <button className="hover:text-blue-600">Contact</button>

          <div className="absolute hidden group-hover:block bg-white shadow-lg rounded mt-2 p-4 w-56 text-black">
            <a href="/contact" className="block py-1 hover:text-blue-600">Contact Form</a>
            <a href="/placement" className="block py-1 hover:text-blue-600">Placement Cell</a>
            <a href="/internship" className="block py-1 hover:text-blue-600">Training & Internship Cell</a>
          </div>
        </div>

        {/* Search Bar */}
        <div className="ml-auto">
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 rounded border focus:outline-none"
          />
        </div>
      </nav>
    </header>
  );
}
