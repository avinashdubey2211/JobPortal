// import React from 'react'

// const Dashboard = () => {
//   return (
//     <div>Dashboard</div>
//   )
// }

// export default Dashboard

import React from "react";
import {
  FiBriefcase,
  FiUsers,
  FiFileText,
  FiUserCheck,
  FiTrendingUp,
  FiArrowUpRight,
  FiPlus,
  FiEye,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Jobs",
      value: "128",
      change: "+12.5%",
      icon: <FiBriefcase size={23} />,
      color: "bg-blue-500",
      shadow: "shadow-blue-500/20",
    },
    {
      title: "Total Applications",
      value: "1,240",
      change: "+18.2%",
      icon: <FiFileText size={23} />,
      color: "bg-purple-500",
      shadow: "shadow-purple-500/20",
    },
    {
      title: "Total Recruiters",
      value: "48",
      change: "+8.4%",
      icon: <FiUserCheck size={23} />,
      color: "bg-cyan-500",
      shadow: "shadow-cyan-500/20",
    },
    {
      title: "Total Candidates",
      value: "856",
      change: "+15.3%",
      icon: <FiUsers size={23} />,
      color: "bg-emerald-500",
      shadow: "shadow-emerald-500/20",
    },
  ];

  const recentJobs = [
    {
      id: 1,
      title: "React Developer",
      company: "Tech Solutions",
      applications: 45,
      status: "Active",
    },
    {
      id: 2,
      title: "Node.js Developer",
      company: "Digital Agency",
      applications: 32,
      status: "Active",
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "Creative Studio",
      applications: 28,
      status: "Pending",
    },
    {
      id: 4,
      title: "Full Stack Developer",
      company: "Web Technologies",
      applications: 56,
      status: "Active",
    },
  ];

  const applications = [
    { name: "New Applications", value: 45, color: "bg-blue-500" },
    { name: "Shortlisted", value: 30, color: "bg-purple-500" },
    { name: "Selected", value: 18, color: "bg-emerald-500" },
    { name: "Rejected", value: 7, color: "bg-red-500" },
  ];

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back, Admin! Here's what's happening with your JobPortal.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/40">
          <FiPlus size={18} />
          Add New Job
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {item.title}
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-800">
                  {item.value}
                </h2>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg ${item.color} ${item.shadow} transition group-hover:scale-110`}
              >
                {item.icon}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <FiTrendingUp size={14} />
                {item.change}
              </span>
              <span className="text-xs text-slate-400">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent Jobs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Recent Jobs</h2>
              <p className="mt-1 text-xs text-slate-500">
                Recently posted job openings
              </p>
            </div>

            <button className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-indigo-700">
              View All <FiArrowUpRight size={16} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                  <th className="pb-3 font-semibold">Job Title</th>
                  <th className="pb-3 font-semibold">Applications</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 text-right font-semibold">Action</th>
                </tr>
              </thead>

              <tbody>
                {recentJobs.map((job) => (
                  <tr
                    key={job.id}
                    className="border-b border-slate-50 transition hover:bg-slate-50"
                  >
                    <td className="py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {job.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {job.company}
                      </p>
                    </td>

                    <td className="py-4 text-sm font-medium text-slate-600">
                      {job.applications}
                    </td>

                    <td className="py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          job.status === "Active"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-amber-50 text-amber-600"
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>

                    <td className="py-4 text-right">
                      <button className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600">
                        <FiEye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Application Overview */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800">
            Applications Overview
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Application status distribution
          </p>

          <div className="mt-6 space-y-5">
            {applications.map((item, index) => (
              <div key={index}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-600">
                    {item.name}
                  </span>
                  <span className="text-sm font-bold text-slate-800">
                    {item.value}%
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 p-4">
            <div className="flex items-center gap-2 text-blue-700">
              <FiFileText size={20} />
              <span className="text-sm font-semibold">Total Applications</span>
            </div>
            <h3 className="mt-2 text-2xl font-bold text-slate-800">1,240</h3>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <FiClock size={23} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Pending Reviews</p>
            <h3 className="mt-1 text-xl font-bold text-slate-800">24</h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <FiCheckCircle size={23} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Successful Placements</p>
            <h3 className="mt-1 text-xl font-bold text-slate-800">86</h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <FiUserCheck size={23} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Active Recruiters</p>
            <h3 className="mt-1 text-xl font-bold text-slate-800">48</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
