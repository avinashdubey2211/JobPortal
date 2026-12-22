import React, { useState } from "react";
import {
  FiSearch,
  FiPlus,
  FiEye,
  FiEdit,
  FiTrash2,
  FiUsers,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiMapPin,
  FiMail,
} from "react-icons/fi";

const Recruiters = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [recruiters, setRecruiters] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      company: "Tech Solutions",
      email: "rahul@techsolutions.com",
      location: "Noida",
      jobs: 12,
      status: "Active",
      date: "20 Dec 2026",
    },
    {
      id: 2,
      name: "Priya Singh",
      company: "Digital Agency",
      email: "priya@digitalagency.com",
      location: "Lucknow",
      jobs: 8,
      status: "Pending",
      date: "19 Dec 2026",
    },
    {
      id: 3,
      name: "Amit Verma",
      company: "CodeTech Pvt Ltd",
      email: "amit@codetech.com",
      location: "Delhi",
      jobs: 15,
      status: "Active",
      date: "18 Dec 2026",
    },
    {
      id: 4,
      name: "Neha Gupta",
      company: "Web Innovators",
      email: "neha@webinnovators.com",
      location: "Gurgaon",
      jobs: 5,
      status: "Blocked",
      date: "17 Dec 2026",
    },
    {
      id: 5,
      name: "Vikas Kumar",
      company: "Startup Hub",
      email: "vikas@startuphub.com",
      location: "Noida",
      jobs: 10,
      status: "Active",
      date: "16 Dec 2026",
    },
  ]);

  const filteredRecruiters = recruiters.filter((recruiter) => {
    const matchesSearch =
      recruiter.name.toLowerCase().includes(search.toLowerCase()) ||
      recruiter.company.toLowerCase().includes(search.toLowerCase()) ||
      recruiter.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || recruiter.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateStatus = (id, status) => {
    setRecruiters((prev) =>
      prev.map((recruiter) =>
        recruiter.id === id ? { ...recruiter, status } : recruiter,
      ),
    );
  };

  const deleteRecruiter = (id) => {
    if (window.confirm("Are you sure you want to delete this recruiter?")) {
      setRecruiters((prev) => prev.filter((recruiter) => recruiter.id !== id));
    }
  };

  const stats = [
    {
      title: "Total Recruiters",
      value: recruiters.length,
      icon: <FiUsers />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Active Recruiters",
      value: recruiters.filter((r) => r.status === "Active").length,
      icon: <FiCheckCircle />,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Pending Approval",
      value: recruiters.filter((r) => r.status === "Pending").length,
      icon: <FiClock />,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Blocked Recruiters",
      value: recruiters.filter((r) => r.status === "Blocked").length,
      icon: <FiXCircle />,
      color: "bg-red-50 text-red-600",
    },
  ];

  const statusStyle = {
    Active: "bg-green-100 text-green-700",
    Pending: "bg-orange-100 text-orange-700",
    Blocked: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Manage Recruiters
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor all registered recruiters.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:scale-105">
          <FiPlus size={18} />
          Add Recruiter
        </button>
      </div>

      {/* Stats */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.title}</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-800">
                  {stat.value}
                </h2>
              </div>

              <div className={`rounded-xl p-3 text-xl ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recruiters Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        {/* Search & Filter */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-800">All Recruiters</h2>
            <p className="mt-1 text-xs text-slate-500">
              View and manage recruiter accounts.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search recruiter..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-4">Recruiter</th>
                <th className="px-5 py-4">Company</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Posted Jobs</th>
                <th className="px-5 py-4">Joined Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecruiters.length > 0 ? (
                filteredRecruiters.map((recruiter) => (
                  <tr
                    key={recruiter.id}
                    className="transition hover:bg-blue-50/40"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 font-bold text-white">
                          {recruiter.name.charAt(0)}
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {recruiter.name}
                          </p>
                          <p className="flex items-center gap-1 text-xs text-slate-500">
                            <FiMail size={12} />
                            {recruiter.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-slate-700">
                      {recruiter.company}
                    </td>

                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1 text-sm text-slate-600">
                        <FiMapPin className="text-slate-400" />
                        {recruiter.location}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                      {recruiter.jobs}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500">
                      {recruiter.date}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle[recruiter.status]}`}
                      >
                        {recruiter.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          title="View"
                          onClick={() => alert(`Recruiter: ${recruiter.name}`)}
                          className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                        >
                          <FiEye />
                        </button>

                        {recruiter.status === "Pending" && (
                          <button
                            title="Approve"
                            onClick={() => updateStatus(recruiter.id, "Active")}
                            className="rounded-lg bg-green-50 p-2 text-green-600 transition hover:bg-green-100"
                          >
                            <FiCheckCircle />
                          </button>
                        )}

                        {recruiter.status === "Active" && (
                          <button
                            title="Block"
                            onClick={() =>
                              updateStatus(recruiter.id, "Blocked")
                            }
                            className="rounded-lg bg-orange-50 p-2 text-orange-600 transition hover:bg-orange-100"
                          >
                            <FiXCircle />
                          </button>
                        )}

                        {recruiter.status === "Blocked" && (
                          <button
                            title="Activate"
                            onClick={() => updateStatus(recruiter.id, "Active")}
                            className="rounded-lg bg-green-50 p-2 text-green-600 transition hover:bg-green-100"
                          >
                            <FiCheckCircle />
                          </button>
                        )}

                        <button
                          title="Edit"
                          onClick={() => alert("Edit feature coming soon")}
                          className="rounded-lg bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"
                        >
                          <FiEdit />
                        </button>

                        <button
                          title="Delete"
                          onClick={() => deleteRecruiter(recruiter.id)}
                          className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="py-10 text-center text-sm text-slate-500"
                  >
                    No recruiters found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
          Showing {filteredRecruiters.length} of {recruiters.length} recruiters
        </div>
      </div>
    </div>
  );
};

export default Recruiters;
