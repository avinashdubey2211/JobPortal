// import React from "react";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();

//   const formik = useFormik({
//     initialValues: {
//       email: "",
//       password: "",
//     },

//     validationSchema: Yup.object({
//       email: Yup.string()
//         .email("Please enter a valid email")
//         .required("Email is required"),

//       password: Yup.string()
//         .min(6, "Password must be at least 6 characters")
//         .required("Password is required"),
//     }),

//     onSubmit: (values) => {
//       const staticEmail = "admin@gmail.com";
//       const staticPassword = "Admin@123";

//       if (
//         values.email === staticEmail &&
//         values.password === staticPassword
//       ) {
//         navigate("/dashboard");
//       } else {
//         alert("Invalid email or password");
//       }
//     },
//   });

//   return (
//     <div
//       className="min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat px-4"
//       style={{
//         backgroundImage:
//           "linear-gradient(rgba(10, 5, 35, 0.25), rgba(10, 5, 35, 0.25)), url('/bg.png')",
//       }}
//     >
//       {/* Login Card */}
//       <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">

//         {/* Header */}
//         <div className="mb-8 text-center">
//           <h1 className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-4xl font-bold text-transparent">
//             Welcome Back
//           </h1>

//           <p className="mt-2 text-sm text-gray-300">
//             Login to your account
//           </p>
//         </div>

//         <form onSubmit={formik.handleSubmit} className="space-y-5">

//           {/* Email */}
//           <div>
//             <label className="mb-2 block text-sm font-medium text-gray-200">
//               Email
//             </label>

//             <input
//               type="email"
//               name="email"
//               placeholder="Enter your email"
//               value={formik.values.email}
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//               className="h-12 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-white outline-none placeholder:text-gray-400 transition focus:border-purple-400 focus:bg-white/15 focus:ring-2 focus:ring-purple-500/30"
//             />

//             {formik.touched.email && formik.errors.email && (
//               <p className="mt-1 text-xs text-pink-400">
//                 {formik.errors.email}
//               </p>
//             )}
//           </div>

//           {/* Password */}
//           <div>
//             <label className="mb-2 block text-sm font-medium text-gray-200">
//               Password
//             </label>

//             <input
//               type="password"
//               name="password"
//               placeholder="Enter your password"
//               value={formik.values.password}
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//               className="h-12 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-white outline-none placeholder:text-gray-400 transition focus:border-purple-400 focus:bg-white/15 focus:ring-2 focus:ring-purple-500/30"
//             />

//             {formik.touched.password && formik.errors.password && (
//               <p className="mt-1 text-xs text-pink-400">
//                 {formik.errors.password}
//               </p>
//             )}
//           </div>

//           {/* Login Button */}
//           <button
//             type="submit"
//             className="h-12 w-full rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 font-semibold text-white shadow-lg shadow-purple-500/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/30 active:scale-[0.98]"
//           >
//             Login
//           </button>
//         </form>

//         {/* Footer */}
//         <p className="mt-6 text-center text-xs text-gray-400">
//           Admin Login
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .email("Please enter a valid email")
        .required("Email is required"),

      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),

    onSubmit: (values) => {
      const staticEmail = "admin@gmail.com";
      const staticPassword = "Admin@123";

      if (values.email === staticEmail && values.password === staticPassword) {
        navigate("/dashboard");
      } else {
        alert("Invalid email or password");
      }
    },
  });

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-[#0B0F19] text-white">
      {/* LEFT SIDE - Form */}
      <div className="flex flex-col justify-center items-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="w-full max-w-md space-y-8">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 shadow-lg shadow-purple-500/20">
              <svg
                className="h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              JOBPORTAL
            </span>
          </div>

          {/* Header */}
          <div>
            <h1 className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent">
              Welcome Back
            </h1>
            <p className="mt-2 text-sm text-gray-400">Login to your account</p>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-500">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206"
                    />
                  </svg>
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="h-12 w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 text-white outline-none placeholder:text-gray-500 transition focus:border-purple-400 focus:bg-white/10 focus:ring-2 focus:ring-purple-500/20"
                />
              </div>

              {formik.touched.email && formik.errors.email && (
                <p className="mt-1.5 text-xs text-pink-400 font-medium">
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-500">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="h-12 w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 text-white outline-none placeholder:text-gray-500 transition focus:border-purple-400 focus:bg-white/10 focus:ring-2 focus:ring-purple-500/20"
                />
              </div>

              {formik.touched.password && formik.errors.password && (
                <p className="mt-1.5 text-xs text-pink-400 font-medium">
                  {formik.errors.password}
                </p>
              )}
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="mt-4 h-12 w-full rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 font-semibold text-white shadow-lg shadow-purple-500/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/30 active:scale-[0.98]"
            >
              Login
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-xs text-gray-500 hover:text-gray-400 cursor-pointer transition">
            Admin Login
          </p>
        </div>
      </div>

      {/* RIGHT SIDE - Image */}
      <div className="hidden lg:block relative w-full h-screen">
        <img
          src="/Form.webp"
          alt="Job Portal Visual Dashboard"
          className="h-full w-full object-cover"
        />
        {/* Subtle dark overlay for premium feel */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19]/60 via-transparent to-transparent" />
      </div>
    </div>
  );
};

export default Login;
