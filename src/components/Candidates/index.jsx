import React, { useState } from "react";
import {
  FiUsers,
  FiUserCheck,
  FiUserPlus,
  FiSearch,
  FiEye,
  FiEdit,
  FiTrash2,
  FiFilter,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

const Candidates = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const candidates = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "+91 9876543210",
      position: "React Developer",
      location: "Lucknow",
      experience: "2 Years",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@gmail.com",
      phone: "+91 9876543211",
      position: "UI/UX Designer",
      location: "Noida",
      experience: "3 Years",
      status: "Shortlisted",
    },
    {
      id: 3,
      name: "Amit Kumar",
      email: "amit@gmail.com",
      phone: "+91 9876543212",
      position: "Node.js Developer",
      location: "Delhi",
      experience: "1 Year",
      status: "Active",
    },
    {
      id: 4,
      name: "Sneha Singh",
      email: "sneha@gmail.com",
      phone: "+91 9876543213",
      position: "Frontend Developer",
      location: "Gurgaon",
      experience: "2 Years",
      status: "Rejected",
    },
    {
      id: 5,
      name: "Vikas Gupta",
      email: "vikas@gmail.com",
      phone: "+91 9876543214",
      position: "Full Stack Developer",
      location: "Lucknow",
      experience: "4 Years",
      status: "Shortlisted",
    },
  ];

  const stats = [
    {
      title: "Total Candidates",
      value: candidates.length,
      icon: <FiUsers size={23} />,
      color: "bg-blue-500",
    },
    {
      title: "Active Candidates",
      value: candidates.filter((c) => c.status === "Active").length,
      icon: <FiUserCheck size={23} />,
      color: "bg-emerald-500",
    },
    {
      title: "Shortlisted",
      value: candidates.filter((c) => c.status === "Shortlisted").length,
      icon: <FiUserPlus size={23} />,
      color: "bg-purple-500",
    },
  ];

  const filteredCandidates = candidates.filter((candidate) => {
    const matchesSearch =
      candidate.name.toLowerCase().includes(search.toLowerCase()) ||
      candidate.email.toLowerCase().includes(search.toLowerCase()) ||
      candidate.position.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = status === "All" || candidate.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Candidates Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor all registered candidates.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
          <FiUserPlus size={18} />
          Add Candidate
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg"
          >
            <div>
              <p className="text-sm font-medium text-slate-500">{item.title}</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                {item.value}
              </h2>
            </div>

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl text-white ${item.color}`}
            >
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Candidates Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        {/* Search and Filter */}
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-800">All Candidates</h2>
            <p className="mt-1 text-xs text-slate-500">
              View and manage candidate information.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search candidates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 sm:w-64"
              />
            </div>

            <div className="relative">
              <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 py-2.5 pl-10 pr-8 text-sm outline-none focus:border-blue-500 sm:w-40"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                <th className="pb-4">Candidate</th>
                <th className="pb-4">Contact</th>
                <th className="pb-4">Position</th>
                <th className="pb-4">Experience</th>
                <th className="pb-4">Status</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCandidates.map((candidate) => (
                <tr
                  key={candidate.id}
                  className="border-b border-slate-50 transition hover:bg-slate-50"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-600">
                        {candidate.name.charAt(0)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {candidate.name}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                          <FiMapPin size={12} />
                          {candidate.location}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4">
                    <p className="flex items-center gap-2 text-xs text-slate-600">
                      <FiMail size={13} />
                      {candidate.email}
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                      <FiPhone size={13} />
                      {candidate.phone}
                    </p>
                  </td>

                  <td className="py-4 text-sm font-medium text-slate-600">
                    {candidate.position}
                  </td>

                  <td className="py-4 text-sm text-slate-600">
                    {candidate.experience}
                  </td>

                  <td className="py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        candidate.status === "Active"
                          ? "bg-emerald-50 text-emerald-600"
                          : candidate.status === "Shortlisted"
                            ? "bg-purple-50 text-purple-600"
                            : "bg-red-50 text-red-600"
                      }`}
                    >
                      {candidate.status}
                    </span>
                  </td>

                  <td className="py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        title="View Candidate"
                        className="rounded-lg p-2 text-blue-500 transition hover:bg-blue-50"
                      >
                        <FiEye size={17} />
                      </button>

                      <button
                        title="Edit Candidate"
                        className="rounded-lg p-2 text-emerald-500 transition hover:bg-emerald-50"
                      >
                        <FiEdit size={17} />
                      </button>

                      <button
                        title="Delete Candidate"
                        className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                      >
                        <FiTrash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredCandidates.length === 0 && (
            <div className="py-10 text-center text-sm text-slate-400">
              No candidates found.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-5 flex flex-col justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row">
          <p>
            Showing {filteredCandidates.length} of {candidates.length}{" "}
            candidates
          </p>
          <p>Candidate Management</p>
        </div>
      </div>
    </div>
  );
};

export default Candidates;
