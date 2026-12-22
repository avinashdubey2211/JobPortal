import React, { useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiEdit,
  FiTrash2,
  FiEye,
  FiBriefcase,
  FiMapPin,
  FiFilter,
} from "react-icons/fi";

const ManageJobs = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "React Developer",
      company: "Tech Solutions",
      location: "Noida",
      type: "Full Time",
      salary: "4-6 LPA",
      applications: 45,
      status: "Active",
    },
    {
      id: 2,
      title: "Node.js Developer",
      company: "Digital Agency",
      location: "Lucknow",
      type: "Full Time",
      salary: "3-5 LPA",
      applications: 32,
      status: "Active",
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "Creative Studio",
      location: "Delhi",
      type: "Remote",
      salary: "5-7 LPA",
      applications: 28,
      status: "Pending",
    },
    {
      id: 4,
      title: "Full Stack Developer",
      company: "Web Technologies",
      location: "Gurgaon",
      type: "Full Time",
      salary: "6-8 LPA",
      applications: 56,
      status: "Active",
    },
    {
      id: 5,
      title: "Python Developer",
      company: "Code Solutions",
      location: "Noida",
      type: "Part Time",
      salary: "3-4 LPA",
      applications: 18,
      status: "Closed",
    },
  ]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      setJobs((prev) => prev.filter((job) => job.id !== id));
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || job.status === filter;

    return matchesSearch && matchesFilter;
  });

  const statusStyle = {
    Active: "bg-emerald-50 text-emerald-600",
    Pending: "bg-amber-50 text-amber-600",
    Closed: "bg-red-50 text-red-600",
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Jobs</h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, manage and monitor all job postings.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/40">
          <FiPlus size={18} />
          Add New Job
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            title: "Total Jobs",
            value: jobs.length,
            color: "text-blue-600",
            icon: <FiBriefcase size={22} />,
          },
          {
            title: "Active Jobs",
            value: jobs.filter((j) => j.status === "Active").length,
            color: "text-emerald-600",
            icon: <FiEye size={22} />,
          },
          {
            title: "Total Applications",
            value: jobs.reduce((sum, j) => sum + j.applications, 0),
            color: "text-purple-600",
            icon: <FiPlus size={22} />,
          },
        ].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 ${item.color}`}
            >
              {item.icon}
            </div>
            <div>
              <p className="text-sm text-slate-500">{item.title}</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-800">
                {item.value}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Job Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Search & Filter */}
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row">
          <div>
            <h2 className="font-bold text-slate-800">All Job Listings</h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage all your posted jobs here.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search jobs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 sm:w-52"
              />
            </div>

            <div className="relative">
              <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 py-2.5 pl-10 pr-8 text-sm outline-none focus:border-blue-500 sm:w-36"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wider text-slate-500">
                <th className="px-5 py-4">Job Details</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Job Type</th>
                <th className="px-5 py-4">Salary</th>
                <th className="px-5 py-4">Applications</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredJobs.map((job) => (
                <tr
                  key={job.id}
                  className="border-t border-slate-100 transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {job.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{job.company}</p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="flex items-center gap-1 text-sm text-slate-600">
                      <FiMapPin size={14} /> {job.location}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {job.type}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-slate-700">
                    {job.salary}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                    {job.applications}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[job.status]}`}
                    >
                      {job.status}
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
                        title="Edit"
                        className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                      >
                        <FiEdit size={17} />
                      </button>
                      <button
                        title="Delete"
                        onClick={() => handleDelete(job.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <FiTrash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredJobs.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="py-10 text-center text-sm text-slate-400"
                  >
                    No jobs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
          Showing {filteredJobs.length} of {jobs.length} jobs
        </div>
      </div>
    </div>
  );
};

export default ManageJobs;
