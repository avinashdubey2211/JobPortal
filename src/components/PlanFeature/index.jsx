import React, { useState } from "react";
import {
  FiLayers,
  FiUsers,
  FiDollarSign,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiCheck,
  FiX,
  FiStar,
  FiZap,
} from "react-icons/fi";

const PlanFeature = () => {
  const [plans, setPlans] = useState([
    {
      id: 1,
      name: "Free",
      price: 0,
      duration: "month",
      description: "Perfect for getting started.",
      users: 120,
      status: "Active",
      features: [
        "5 Job Posts",
        "Basic Candidate Search",
        "Email Support",
        "Basic Dashboard",
      ],
    },
    {
      id: 2,
      name: "Basic",
      price: 999,
      duration: "month",
      description: "For small recruitment teams.",
      users: 85,
      status: "Active",
      features: [
        "20 Job Posts",
        "Advanced Candidate Search",
        "Email Support",
        "Application Management",
      ],
    },
    {
      id: 3,
      name: "Premium",
      price: 2499,
      duration: "month",
      description: "For growing businesses.",
      users: 45,
      status: "Active",
      features: [
        "Unlimited Job Posts",
        "Priority Candidate Search",
        "Priority Support",
        "Advanced Analytics",
      ],
    },
    {
      id: 4,
      name: "Enterprise",
      price: 4999,
      duration: "month",
      description: "For large recruitment agencies.",
      users: 18,
      status: "Inactive",
      features: [
        "Unlimited Job Posts",
        "Dedicated Account Manager",
        "24/7 Priority Support",
        "Custom Analytics",
      ],
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    duration: "month",
    description: "",
    features: "",
  });

  const totalSubscriptions = plans.reduce(
    (total, plan) => total + plan.users,
    0,
  );

  const monthlyRevenue = plans.reduce(
    (total, plan) =>
      total + (plan.duration === "month" ? plan.price * plan.users : 0),
    0,
  );

  const stats = [
    {
      title: "Total Plans",
      value: plans.length,
      icon: <FiLayers size={23} />,
      color: "bg-blue-500",
    },
    {
      title: "Active Subscriptions",
      value: totalSubscriptions,
      icon: <FiUsers size={23} />,
      color: "bg-emerald-500",
    },
    {
      title: "Monthly Revenue",
      value: `₹${monthlyRevenue.toLocaleString("en-IN")}`,
      icon: <FiDollarSign size={23} />,
      color: "bg-purple-500",
    },
  ];

  const openAddModal = () => {
    setEditingPlan(null);
    setForm({
      name: "",
      price: "",
      duration: "month",
      description: "",
      features: "",
    });
    setShowModal(true);
  };

  const openEditModal = (plan) => {
    setEditingPlan(plan);
    setForm({
      name: plan.name,
      price: plan.price,
      duration: plan.duration,
      description: plan.description,
      features: plan.features.join("\n"),
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedPlan = {
      ...form,
      id: editingPlan ? editingPlan.id : Date.now(),
      price: Number(form.price),
      users: editingPlan ? editingPlan.users : 0,
      status: editingPlan ? editingPlan.status : "Active",
      features: form.features
        .split("\n")
        .map((feature) => feature.trim())
        .filter(Boolean),
    };

    if (editingPlan) {
      setPlans((prev) =>
        prev.map((plan) => (plan.id === editingPlan.id ? updatedPlan : plan)),
      );
    } else {
      setPlans((prev) => [...prev, updatedPlan]);
    }

    setShowModal(false);
  };

  const deletePlan = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this plan?",
    );

    if (confirmDelete) {
      setPlans((prev) => prev.filter((plan) => plan.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setPlans((prev) =>
      prev.map((plan) =>
        plan.id === id
          ? {
              ...plan,
              status: plan.status === "Active" ? "Inactive" : "Active",
            }
          : plan,
      ),
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Plans & Features
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage subscription plans, pricing and features.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
        >
          <FiPlus size={18} />
          Add New Plan
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg"
          >
            <div>
              <p className="text-sm font-medium text-slate-500">{item.title}</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-800">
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

      {/* Plans */}
      <div>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-800">
            Available Subscription Plans
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Manage your platform pricing and subscription features.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              {plan.name === "Premium" && (
                <span className="absolute -top-3 right-4 flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                  <FiStar size={12} />
                  Popular
                </span>
              )}

              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <FiZap size={22} />
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    plan.status === "Active"
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {plan.status}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-800">
                {plan.name}
              </h3>

              <p className="mt-1 min-h-10 text-xs text-slate-500">
                {plan.description}
              </p>

              <div className="mt-4">
                <span className="text-3xl font-bold text-slate-800">
                  ₹{plan.price.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-slate-400">/{plan.duration}</span>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-50 p-3">
                <FiUsers className="text-blue-500" size={17} />
                <span className="text-sm text-slate-600">
                  {plan.users} Subscribers
                </span>
              </div>

              <div className="my-5 border-t border-slate-100" />

              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                Plan Features
              </p>

              <ul className="flex-1 space-y-3">
                {plan.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-xs text-slate-600"
                  >
                    <FiCheck
                      size={15}
                      className="mt-0.5 shrink-0 text-emerald-500"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                <button
                  onClick={() => openEditModal(plan)}
                  className="flex items-center justify-center gap-1 rounded-lg bg-blue-50 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-100"
                >
                  <FiEdit size={14} />
                  Edit
                </button>

                <button
                  onClick={() => toggleStatus(plan.id)}
                  className="rounded-lg bg-amber-50 py-2 text-xs font-semibold text-amber-600 hover:bg-amber-100"
                >
                  {plan.status === "Active" ? "Disable" : "Enable"}
                </button>

                <button
                  onClick={() => deletePlan(plan.id)}
                  className="flex items-center justify-center rounded-lg bg-red-50 py-2 text-red-500 hover:bg-red-100"
                  title="Delete Plan"
                >
                  <FiTrash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {plans.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center text-sm text-slate-400">
            No subscription plans available. Add your first plan.
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {editingPlan ? "Edit Plan" : "Create New Plan"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter plan details and features.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"
              >
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Plan Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter plan name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    placeholder="999"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Duration
                  </label>
                  <select
                    value={form.duration}
                    onChange={(e) =>
                      setForm({ ...form, duration: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="month">Monthly</option>
                    <option value="year">Yearly</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>
                <input
                  type="text"
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Short plan description"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Features (One per line)
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.features}
                  onChange={(e) =>
                    setForm({ ...form, features: e.target.value })
                  }
                  placeholder={"10 Job Posts\nCandidate Search\nEmail Support"}
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-blue-500/30"
                >
                  {editingPlan ? "Update Plan" : "Create Plan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanFeature;
