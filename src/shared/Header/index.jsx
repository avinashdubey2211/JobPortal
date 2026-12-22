// import React from "react";
// import {
//   FiSearch,
//   FiBell,
//   FiUser,
//   FiChevronDown,
//   FiMenu,
// } from "react-icons/fi";

// const Header = ({ onMenuClick }) => {
//   return (
//     <header className="sticky top-0 z-50 h-16 w-full border-b border-gray-200 bg-white shadow-sm">
//       <div className="flex h-full items-center justify-between px-3 sm:px-4 md:px-6">
//         {/* Left */}
//         <div className="flex items-center gap-3">
//           {/* Mobile Menu */}
//           <button
//             onClick={onMenuClick}
//             className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 lg:hidden"
//           >
//             <FiMenu size={22} />
//           </button>

//           <h1 className="text-lg font-bold text-gray-800 sm:text-xl">
//             Admin Panel
//           </h1>
//         </div>

//         {/* Right */}
//         <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
//           {/* Search */}
//           <div className="relative hidden sm:block md:w-48 lg:w-64">
//             <FiSearch
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//               size={18}
//             />

//             <input
//               type="text"
//               placeholder="Search..."
//               className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white"
//             />
//           </div>

//           {/* Mobile Search */}
//           <button className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 sm:hidden">
//             <FiSearch size={19} />
//           </button>

//           {/* Notification */}
//           <button className="relative flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100">
//             <FiBell size={20} />

//             <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
//           </button>

//           {/* Divider */}
//           <div className="hidden h-8 w-px bg-gray-200 sm:block" />

//           {/* Profile */}
//           <button className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-gray-100">
//             <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 sm:h-9 sm:w-9">
//               <FiUser size={20} className="text-indigo-600" />
//             </div>

//             {/* Hide text on small devices */}
//             <div className="hidden text-left md:block">
//               <p className="text-sm font-semibold text-gray-800">Admin</p>

//               <p className="text-xs text-gray-400">Administrator</p>
//             </div>

//             <FiChevronDown
//               size={16}
//               className="hidden text-gray-400 md:block"
//             />
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

import {
  FiSearch,
  FiBell,
  FiUser,
  FiChevronDown,
  FiMenu,
  FiBriefcase,
  FiLogOut,
  FiSettings,
} from "react-icons/fi";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Header = ({ onMenuClick }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="flex h-full items-center justify-between px-3 sm:px-4 md:px-6">
        {/* LEFT SECTION */}
        <div className="flex items-center gap-3">
          {/* Mobile Sidebar Button */}
          <button
            onClick={onMenuClick}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <FiMenu size={22} />
          </button>

          {/* JobPortal Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white sm:h-10 sm:w-10">
              <FiBriefcase size={21} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-800 sm:text-xl">
                JobPortal
              </h1>

              <p className="hidden text-xs text-gray-500 sm:block">
                Admin Panel
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
          {/* Search Desktop */}
          <div className="relative hidden sm:block md:w-48 lg:w-64">
            <FiSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search..."
              className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white"
            />
          </div>

          {/* Mobile Search */}
          <button className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 sm:hidden">
            <FiSearch size={19} />
          </button>

          {/* Notification */}
          <div className="relative">
            <button
              onClick={() => setNotificationOpen(!notificationOpen)}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100"
            >
              <FiBell size={20} />

              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </button>

            {notificationOpen && (
              <div className="absolute right-0 top-12 z-50 w-64 rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
                <h3 className="font-semibold text-gray-800">Notifications</h3>

                <p className="mt-2 text-sm text-gray-500">
                  No new notifications.
                </p>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="hidden h-8 w-px bg-gray-200 sm:block" />

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-gray-100"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 sm:h-9 sm:w-9">
                <FiUser size={20} className="text-indigo-600" />
              </div>

              <div className="hidden text-left md:block">
                <p className="text-sm font-semibold text-gray-800">Admin</p>

                <p className="text-xs text-gray-400">admin@gmail.com</p>
              </div>

              <FiChevronDown
                size={16}
                className={`hidden text-gray-400 transition md:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {profileOpen && (
              <div className="absolute right-0 top-12 z-50 w-52 overflow-hidden rounded-xl border border-gray-200 bg-white py-2 shadow-xl">
                <div className="border-b border-gray-100 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-800">Admin</p>

                  <p className="text-xs text-gray-500">admin@gmail.com</p>
                </div>

                <button
                  onClick={() => setProfileOpen(false)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50"
                >
                  <FiUser size={17} />
                  My Profile
                </button>

                <button
                  onClick={() => setProfileOpen(false)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50"
                >
                  <FiSettings size={17} />
                  Settings
                </button>

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 border-t border-gray-100 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                >
                  <FiLogOut size={17} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
