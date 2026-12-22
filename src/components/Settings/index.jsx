import React, { useState } from "react";
import {
  FiUser,
  FiBell,
  FiLock,
  FiGlobe,
  FiMoon,
  FiMail,
  FiShield,
  FiTrash2,
  FiSave,
} from "react-icons/fi";

const Settings = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    updates: true,
  });

  const [darkMode, setDarkMode] = useState(false);

  const toggleNotification = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const Toggle = ({ enabled, onClick }) => (
    <button
      type="button"
      onClick={onClick}
      className={`relative h-6 w-11 rounded-full transition ${
        enabled ? "bg-indigo-600" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
          enabled ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your account preferences and settings.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Sidebar */}
          <div className="h-fit rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h3 className="mb-4 text-sm font-semibold text-gray-800">
              Settings Menu
            </h3>

            {[
              { icon: FiUser, label: "Account" },
              { icon: FiBell, label: "Notifications" },
              { icon: FiLock, label: "Security" },
              { icon: FiGlobe, label: "Language" },
              { icon: FiMoon, label: "Appearance" },
            ].map((item) => (
              <button
                key={item.label}
                className="mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-600 transition hover:bg-indigo-50 hover:text-indigo-600"
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </div>

          {/* Main Settings */}
          <div className="space-y-6 lg:col-span-2">
            {/* Account */}
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <FiUser className="text-indigo-600" size={20} />
                <h2 className="font-semibold text-gray-800">
                  Account Settings
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-gray-600">
                    Full Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Avinash Dubey"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600">
                    Email Address
                  </label>
                  <input
                    type="email"
                    defaultValue="avinash@example.com"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <FiBell className="text-indigo-600" size={20} />
                <h2 className="font-semibold text-gray-800">Notifications</h2>
              </div>

              {[
                { key: "email", label: "Email Notifications" },
                { key: "push", label: "Push Notifications" },
                { key: "updates", label: "Product Updates" },
              ].map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between border-b border-gray-100 py-4 last:border-0"
                >
                  <span className="text-sm text-gray-700">{item.label}</span>
                  <Toggle
                    enabled={notifications[item.key]}
                    onClick={() => toggleNotification(item.key)}
                  />
                </div>
              ))}
            </div>

            {/* Appearance */}
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <FiMoon className="text-indigo-600" size={20} />
                <h2 className="font-semibold text-gray-800">Appearance</h2>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Dark Mode</p>
                  <p className="text-xs text-gray-400">
                    Change your application appearance.
                  </p>
                </div>

                <Toggle
                  enabled={darkMode}
                  onClick={() => setDarkMode(!darkMode)}
                />
              </div>
            </div>

            {/* Security */}
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <FiShield className="text-indigo-600" size={20} />
                <h2 className="font-semibold text-gray-800">Security</h2>
              </div>

              <button className="flex w-full items-center justify-between rounded-lg border border-gray-200 p-4 text-sm text-gray-700 transition hover:border-indigo-300 hover:bg-indigo-50">
                Change Password
                <FiLock size={17} />
              </button>
            </div>

            {/* Danger Zone */}
            <div className="rounded-xl border border-red-100 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <FiTrash2 className="text-red-500" size={20} />
                <h2 className="font-semibold text-red-600">Danger Zone</h2>
              </div>

              <p className="mb-4 text-sm text-gray-500">
                Permanently delete your account and associated data.
              </p>

              <button className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50">
                Delete Account
              </button>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700">
                <FiSave size={17} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
