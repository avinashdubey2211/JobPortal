import React, { useState } from "react";
import {
  FiTrendingUp,
  FiBriefcase,
  FiUsers,
  FiFileText,
  FiUserCheck,
  FiArrowUpRight,
  FiArrowDownRight,
  FiCalendar,
  FiDownload,
} from "react-icons/fi";

const Analytics = () => {
  const [period, setPeriod] = useState("6 Months");

  const stats = [
    {
      title: "Total Applications",
      value: "1,240",
      change: "+18.2%",
      icon: <FiFileText size={22} />,
      color: "bg-blue-500",
    },
    {
      title: "Total Jobs",
      value: "128",
      change: "+12.5%",
      icon: <FiBriefcase size={22} />,
      color: "bg-purple-500",
    },
    {
      title: "Total Candidates",
      value: "856",
      change: "+15.3%",
      icon: <FiUsers size={22} />,
      color: "bg-emerald-500",
    },
    {
      title: "Active Recruiters",
      value: "48",
      change: "+8.4%",
      icon: <FiUserCheck size={22} />,
      color: "bg-cyan-500",
    },
  ];

  const monthlyData = [
    { month: "Jan", applications: 35, hired: 20 },
    { month: "Feb", applications: 55, hired: 30 },
    { month: "Mar", applications: 45, hired: 25 },
    { month: "Apr", applications: 75, hired: 40 },
    { month: "May", applications: 60, hired: 35 },
    { month: "Jun", applications: 90, hired: 55 },
  ];

  const jobCategories = [
    { name: "Frontend Developer", value: 35, color: "bg-blue-500" },
    { name: "Backend Developer", value: 25, color: "bg-purple-500" },
    { name: "Full Stack Developer", value: 20, color: "bg-emerald-500" },
    { name: "UI/UX Designer", value: 12, color: "bg-orange-500" },
    { name: "Others", value: 8, color: "bg-cyan-500" },
  ];

  const activities = [
    {
      title: "New candidate registered",
      description: "Rahul Sharma joined JobPortal",
      time: "10 minutes ago",
      color: "bg-blue-500",
    },
    {
      title: "New job published",
      description: "React Developer at Tech Solutions",
      time: "30 minutes ago",
      color: "bg-emerald-500",
    },
    {
      title: "Candidate shortlisted",
      description: "Priya Verma was shortlisted",
      time: "1 hour ago",
      color: "bg-purple-500",
    },
    {
      title: "New recruiter registered",
      description: "Digital Agency joined the platform",
      time: "2 hours ago",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Analytics Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track your JobPortal performance and recruitment insights.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option>6 Months</option>
            <option>12 Months</option>
            <option>30 Days</option>
          </select>

          <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
            <FiDownload size={17} />
            Export Report
          </button>
        </div>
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
                <p className="text-sm font-medium text-slate-500">
                  {item.title}
                </p>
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

            <div className="mt-4 flex items-center gap-2">
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <FiTrendingUp size={14} />
                {item.change}
              </span>
              <span className="text-xs text-slate-400">vs last period</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Analytics */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recruitment Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Recruitment Performance
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Monthly applications and successful hires
              </p>
            </div>

            <div className="flex gap-4 text-xs">
              <span className="flex items-center gap-2 text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                Applications
              </span>
              <span className="flex items-center gap-2 text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Hired
              </span>
            </div>
          </div>

          <div className="mt-8 flex h-64 items-end justify-around gap-3 border-b border-slate-100 pb-2">
            {monthlyData.map((item) => (
              <div
                key={item.month}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div className="flex h-full w-full items-end justify-center gap-1">
                  <div
                    title={`Applications: ${item.applications}`}
                    style={{ height: `${item.applications}%` }}
                    className="w-3 rounded-t-md bg-blue-500 transition-all hover:bg-blue-600 sm:w-5"
                  />

                  <div
                    title={`Hired: ${item.hired}`}
                    style={{ height: `${item.hired}%` }}
                    className="w-3 rounded-t-md bg-emerald-500 transition-all hover:bg-emerald-600 sm:w-5"
                  />
                </div>

                <span className="text-xs text-slate-400">{item.month}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-xs text-blue-600">Total Applications</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-800">1,240</h3>
            </div>

            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-xs text-emerald-600">Successful Hires</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-800">186</h3>
            </div>
          </div>
        </div>

        {/* Job Categories */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800">Job Categories</h2>
          <p className="mt-1 text-xs text-slate-500">
            Distribution of job openings
          </p>

          <div className="mt-7 space-y-6">
            {jobCategories.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-600">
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
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Hiring Summary */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800">Hiring Summary</h2>
          <p className="mt-1 text-xs text-slate-500">
            Candidate application status overview
          </p>

          <div className="mt-6 space-y-5">
            {[
              {
                name: "Selected",
                value: 45,
                color: "bg-emerald-500",
              },
              {
                name: "Shortlisted",
                value: 30,
                color: "bg-blue-500",
              },
              {
                name: "Pending",
                value: 15,
                color: "bg-orange-500",
              },
              {
                name: "Rejected",
                value: 10,
                color: "bg-red-500",
              },
            ].map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex justify-between">
                  <span className="text-sm text-slate-600">{item.name}</span>
                  <span className="text-sm font-bold text-slate-800">
                    {item.value}%
                  </span>
                </div>

                <div className="h-2.5 rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800">
            Recent Activities
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Latest updates from your platform
          </p>

          <div className="mt-6 space-y-6">
            {activities.map((item, index) => (
              <div key={index} className="flex gap-3">
                <div
                  className={`mt-1 h-3 w-3 shrink-0 rounded-full ${item.color}`}
                />

                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-slate-700">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.description}
                  </p>
                  <p className="mt-2 text-[11px] text-slate-400">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
