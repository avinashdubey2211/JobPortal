// import React from "react";
// import { NavLink } from "react-router-dom";
// import {
//   FiGrid,
//   FiLayers,
//   FiChevronRight,
//   FiX,
// } from "react-icons/fi";

// const Sidebar = ({ isOpen, onClose }) => {
//   const menuItems = [
//     {
//       id: 1,
//       name: "Dashboard",
//       path: "/dashboard",
//       icon: <FiGrid size={20} />,
//     },
//     {
//       id: 2,
//       name: "Plan & Feature",
//       path: "/plan_feature",
//       icon: <FiLayers size={20} />,
//     },
//   ];

//   return (
//     <>
//       {/* Mobile Overlay */}
//       {isOpen && (
//         <div
//           onClick={onClose}
//           className="fixed inset-0 z-40 bg-black/40 lg:hidden"
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={`
//           fixed left-0 top-16 z-50 h-[calc(100vh-64px)]
//           w-[280px] border-r border-gray-200 bg-white
//           shadow-lg transition-transform duration-300

//           lg:sticky lg:top-16 lg:z-30
//           lg:h-[calc(100vh-64px)]
//           lg:w-[300px]
//           lg:translate-x-0
//           lg:shadow-none

//           ${isOpen ? "translate-x-0" : "-translate-x-full"}
//         `}
//       >
//         {/* Header */}
//         <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">

//           <div>
//             <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
//               Main Menu
//             </p>

//             <h2 className="mt-1 text-lg font-bold text-gray-800">
//               Admin Panel
//             </h2>
//           </div>

//           {/* Close button mobile */}
//           <button
//             onClick={onClose}
//             className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 lg:hidden"
//           >
//             <FiX size={20} />
//           </button>
//         </div>

//         {/* Menu */}
//         <nav className="space-y-1 px-3 py-4">

//           {menuItems.map((item) => (
//             <NavLink
//               key={item.id}
//               to={item.path}
//               onClick={onClose}
//               className={({ isActive }) =>
//                 `group flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200 ${
//                   isActive
//                     ? "bg-indigo-50 text-indigo-600"
//                     : "text-gray-600 hover:bg-gray-50 hover:text-indigo-600"
//                 }`
//               }
//             >
//               {({ isActive }) => (
//                 <>
//                   <div className="flex items-center gap-3">

//                     <span
//                       className={
//                         isActive
//                           ? "text-indigo-600"
//                           : "text-gray-500 group-hover:text-indigo-600"
//                       }
//                     >
//                       {item.icon}
//                     </span>

//                     <span>{item.name}</span>
//                   </div>

//                   <FiChevronRight
//                     size={16}
//                     className={
//                       isActive
//                         ? "text-indigo-600"
//                         : "text-gray-300 group-hover:text-indigo-500"
//                     }
//                   />
//                 </>
//               )}
//             </NavLink>
//           ))}

//         </nav>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;

import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiLayers,
  FiChevronRight,
  FiX,
  FiBriefcase,
  FiUsers,
  FiFileText,
  FiUserCheck,
  FiBarChart2,
} from "react-icons/fi";

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    {
      id: 1,
      name: "Dashboard",
      path: "/dashboard",
      icon: <FiGrid size={20} />,
    },
    {
      id: 2,
      name: "Manage Jobs",
      path: "/jobs",
      icon: <FiBriefcase size={20} />,
    },
    {
      id: 3,
      name: "Applications",
      path: "/applications",
      icon: <FiFileText size={20} />,
    },
    {
      id: 4,
      name: "Recruiters",
      path: "/recruiters",
      icon: <FiUserCheck size={20} />,
    },
    {
      id: 5,
      name: "Candidates",
      path: "/candidates",
      icon: <FiUsers size={20} />,
    },
    {
      id: 6,
      name: "Analytics",
      path: "/analytics",
      icon: <FiBarChart2 size={20} />,
    },
    {
      id: 7,
      name: "Plan & Feature",
      path: "/plan_feature",
      icon: <FiLayers size={20} />,
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-16 z-50 h-[calc(100vh-64px)]
          w-70 border-r border-slate-700/70
          bg-linear-to-b from-slate-950 via-[#172554] to-slate-950
          shadow-xl shadow-slate-950/30
          transition-transform duration-300
          lg:sticky lg:top-16 lg:z-30
          lg:h-[calc(100vh-64px)]
          lg:w-70
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700/70 px-5 py-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[2px] text-cyan-400">
              Main Menu
            </p>

            <h2 className="mt-1 text-lg font-bold tracking-wide text-white">
              Admin <span className="text-cyan-400">Panel</span>
            </h2>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-cyan-400 lg:hidden"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="space-y-2 px-3 py-5">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-slate-500">
            Navigation
          </p>

          {menuItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `group relative flex items-center justify-between overflow-hidden rounded-xl px-3 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "border border-cyan-400/20 bg-linear-to-r from-cyan-500/20 to-blue-500/10 text-cyan-300 shadow-lg shadow-cyan-950/20"
                    : "border border-transparent text-slate-300 hover:border-slate-600 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active Indicator */}
                  {isActive && (
                    <span className="absolute left-0 top-2 h-8 w-1 rounded-r-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
                  )}

                  <div className="flex items-center gap-3">
                    <span
                      className={`transition-all duration-300 ${
                        isActive
                          ? "text-cyan-400"
                          : "text-slate-400 group-hover:text-cyan-400"
                      }`}
                    >
                      {item.icon}
                    </span>

                    <span>{item.name}</span>
                  </div>

                  <FiChevronRight
                    size={17}
                    className={`transition-all duration-300 ${
                      isActive
                        ? "translate-x-0 text-cyan-400"
                        : "text-slate-600 group-hover:translate-x-1 group-hover:text-cyan-400"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Footer */}
        <div className="absolute bottom-0 w-full border-t border-slate-700/70 px-5 py-4">
          <p className="text-center text-xs text-slate-500">
            © 2026{" "}
            <span className="font-semibold text-cyan-400">JobPortal</span>
          </p>
          <p className="mt-1 text-center text-[10px] text-slate-600">
            Admin Dashboard v1.0
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
