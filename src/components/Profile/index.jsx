import React from "react";
import { FiUser, FiMail, FiPhone, FiMapPin, FiEdit2 } from "react-icons/fi";

const Profile = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your personal information and account details.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* Cover */}
          <div className="h-36 bg-linear-to-r from-indigo-600 to-purple-600" />

          <div className="px-6 pb-8">
            <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              {/* User Info */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-indigo-100 text-indigo-600 shadow-sm">
                  <FiUser size={42} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Avinash Dubey
                  </h2>
                  <p className="text-sm text-gray-500">Full Stack Developer</p>
                </div>
              </div>

              <button className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700">
                <FiEdit2 size={16} />
                Edit Profile
              </button>
            </div>

            {/* Details */}
            <div className="mt-10">
              <h3 className="mb-5 text-lg font-semibold text-gray-800">
                Personal Information
              </h3>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <FiUser className="text-indigo-600" size={20} />
                  <div>
                    <p className="text-xs text-gray-400">Full Name</p>
                    <p className="text-sm font-medium text-gray-700">
                      Avinash Dubey
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FiMail className="text-indigo-600" size={20} />
                  <div>
                    <p className="text-xs text-gray-400">Email Address</p>
                    <p className="text-sm font-medium text-gray-700">
                      your@email.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FiPhone className="text-indigo-600" size={20} />
                  <div>
                    <p className="text-xs text-gray-400">Phone Number</p>
                    <p className="text-sm font-medium text-gray-700">
                      +91 XXXXX XXXXX
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FiMapPin className="text-indigo-600" size={20} />
                  <div>
                    <p className="text-xs text-gray-400">Location</p>
                    <p className="text-sm font-medium text-gray-700">
                      Lucknow, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
