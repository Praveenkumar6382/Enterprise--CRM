import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

import { useNotifications } from "../context/NotificationContext";
import {
  FaSignInAlt,
  FaBuilding,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";


import { toast } from "react-toastify";


function Login() {
  const navigate = useNavigate();

  const [tenantId, setTenantId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
const { fetchUnreadCount } = useNotifications();
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { tenantId, email, password }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success("Login Successful");
      navigate("/dashboard");

    } catch (error) {
      toast.error(error?.response?.data?.message || "Login Failed ");
    }
  };


  return (
    <div
      className="
        min-h-screen
        flex
        justify-center
        items-center
        bg-slate-100
        px-4
      "
    >

      <div
        className="
          w-full
          max-w-md
          bg-white
          rounded-xl
          shadow-xl
          p-8
        "
      >

        {/* Title */}
        <h2
          className="
            text-center
            text-2xl
            font-bold
            text-blue-600
            mb-6
            flex
            justify-center
            items-center
            gap-2
          "
        >
          <FaSignInAlt />
          CRM Login
        </h2>


        <form onSubmit={handleLogin}>

          {/* Tenant ID */}
          <div className="mb-4">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              <FaBuilding className="inline mr-2" />
              Tenant ID
            </label>

            <input
              type="text"
              className="
                w-full
                px-4
                py-2
                border
                border-slate-300
                rounded-lg
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
              "
              value={tenantId}
              onChange={(e) => setTenantId(e.target.value)}
              required
            />

          </div>


          {/* Email */}
          <div className="mb-4">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              <FaEnvelope className="inline mr-2" />
              Email
            </label>

            <input
              type="email"
              className="
                w-full
                px-4
                py-2
                border
                border-slate-300
                rounded-lg
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
              "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>


          {/* Password */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              <FaLock className="inline mr-2" />
              Password
            </label>


            <div className="flex">

              <input
                type={showPassword ? "text" : "password"}
                className="
                  flex-1
                  px-4
                  py-2
                  border
                  border-slate-300
                  rounded-l-lg
                  focus:outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />


              <button
                type="button"
                className="
                  px-4
                  border
                  border-l-0
                  border-slate-300
                  rounded-r-lg
                  bg-slate-100
                  hover:bg-slate-200
                "
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>

            </div>

          </div>


          {/* Login Button */}
          <button
            type="submit"
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-2.5
              rounded-lg
              font-semibold
              transition
            "
          >
            Login
          </button>


        </form>


        {/* Register Link */}
        <div className="text-center mt-5">

          <Link
            to="/register"
            className="
              text-blue-600
              hover:underline
              text-sm
            "
          >
            Create New Account
          </Link>

        </div>


      </div>

    </div>
  );
}

export default Login;