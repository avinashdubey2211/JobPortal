import React, { useState } from "react";
import {
  FiSearch,
  FiFilter,
  FiEye,
  FiCheck,
  FiX,
  FiFileText,
  FiUsers,
  FiClock,
  FiCheckCircle,
  FiMapPin,
} from "react-icons/fi";

const Applications = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [applications, setApplications] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      job: "React Developer",
      location: "Noida",
      date: "22 Dec 2026",
      status: "Pending",
    },
    {
      id: 2,
      name: "Priya Singh",
      email: "priya@gmail.com",
      job: "UI/UX Designer",
      location: "Lucknow",
      date: "21 Dec 2026",
      status: "Shortlisted",
    },
    {
      id: 3,
      name: "Amit Verma",
      email: "amit@gmail.com",
      job: "Node.js Developer",
      location: "Delhi",
      date: "20 Dec 2026",
      status: "Selected",
    },
    {
      id: 4,
      name: "Neha Gupta",
      email: "neha@gmail.com",
      job: "Full Stack Developer",
      location: "Gurgaon",
      date: "19 Dec 2026",
      status: "Rejected",
    },
    {
      id: 5,
      name: "Vikas Kumar",
      email: "vikas@gmail.com",
      job: "React Developer",
      location: "Noida",
      date: "18 Dec 2026",
      status: "Pending",
    },
  ]);

  const updateStatus = (id, status) => {
    setApplications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  };

  const filteredApplications = applications.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.job.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  const statusStyle = {
    Pending: "bg-amber-50 text-amber-600",
    Shortlisted: "bg-blue-50 text-blue-600",
    Selected: "bg-emerald-50 text-emerald-600",
    Rejected: "bg-red-50 text-red-600",
  };

  const stats = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: <FiFileText size={22} />,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Pending",
      value: applications.filter((a) => a.status === "Pending").length,
      icon: <FiClock size={22} />,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Shortlisted",
      value: applications.filter((a) => a.status === "Shortlisted").length,
      icon: <FiUsers size={22} />,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Selected",
      value: applications.filter((a) => a.status === "Selected").length,
      icon: <FiCheckCircle size={22} />,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Applications Management
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Review, manage and track candidate applications.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{item.title}</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-800">
                  {item.value}
                </h2>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
              >
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Search & Filter */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-800">All Applications</h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage candidate applications here.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search candidate..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 sm:w-56"
              />
            </div>

            <div className="relative">
              <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 py-2.5 pl-10 pr-8 text-sm outline-none focus:border-blue-500 sm:w-40"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wider text-slate-500">
                <th className="px-5 py-4">Candidate</th>
                <th className="px-5 py-4">Applied Job</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Applied Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-slate-100 transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-sm font-bold text-white">
                        {item.name.charAt(0)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-400">{item.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-slate-700">
                    {item.job}
                  </td>

                  <td className="px-5 py-4">
                    <span className="flex items-center gap-1 text-sm text-slate-600">
                      <FiMapPin size={14} />
                      {item.location}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {item.date}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        title="View"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <FiEye size={17} />
                      </button>

                      <button
                        title="Shortlist"
                        onClick={() => updateStatus(item.id, "Shortlisted")}
                        className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                      >
                        <FiCheck size={17} />
                      </button>

                      <button
                        title="Reject"
                        onClick={() => updateStatus(item.id, "Rejected")}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <FiX size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="py-10 text-center text-sm text-slate-400"
                  >
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
          Showing {filteredApplications.length} of {applications.length}{" "}
          applications
        </div>
      </div>
    </div>
  );
};

export default Applications;
