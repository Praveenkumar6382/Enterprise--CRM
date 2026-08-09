import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

import {
  FaUserPlus,
  FaUser,
  FaEnvelope,
  FaLock,
  FaBuilding,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Register() {
  const [tenantId, setTenantId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const [showPassword, setShowPassword] = useState(false);


  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          tenantId,
          name,
          email,
          password,
          role,
        }
      );

      alert(response.data.message);

      setTenantId("");
      setName("");
      setEmail("");
      setPassword("");
      setRole("admin");

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );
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
          max-w-lg
          bg-white
          rounded-xl
          shadow-xl
          p-8
        "
      >

        {/* Heading */}
        <h2
          className="
            text-center
            text-2xl
            font-bold
            text-green-600
            mb-6
            flex
            justify-center
            items-center
            gap-2
          "
        >
          <FaUserPlus />
          CRM Registration
        </h2>


        <form onSubmit={handleRegister}>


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
                focus:ring-green-500
              "
              placeholder="Enter Tenant ID"
              value={tenantId}
              onChange={(e) => setTenantId(e.target.value)}
              required
            />

          </div>



          {/* Name */}
          <div className="mb-4">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              <FaUser className="inline mr-2" />
              Name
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
                focus:ring-green-500
              "
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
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
                focus:ring-green-500
              "
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>



          {/* Password */}
          <div className="mb-4">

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
                  focus:ring-green-500
                "
                placeholder="Enter Password"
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
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>

            </div>

          </div>



          {/* Role */}
          <div className="mb-6">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Role
            </label>

            <select
              className="
                w-full
                px-4
                py-2
                border
                border-slate-300
                rounded-lg
                focus:outline-none
                focus:ring-2
                focus:ring-green-500
              "
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >

              <option value="Admin">
                Admin
              </option>

              <option value="Manager">
                Manager
              </option>

              <option value="Sales">
                Sales
              </option>

            </select>

          </div>



          {/* Register Button */}
          <button
            type="submit"
            className="
              w-full
              flex
              justify-center
              items-center
              gap-2
              bg-green-600
              hover:bg-green-700
              text-white
              py-2.5
              rounded-lg
              font-semibold
              transition
            "
          >
            <FaUserPlus />
            Register
          </button>


        </form>



        {/* Login Link */}
        <div className="text-center mt-5">

          <Link
            to="/"
            className="
              text-green-600
              hover:underline
              text-sm
            "
          >
            Already have an account? Login
          </Link>

        </div>


      </div>

    </div>
  );
}

export default Register;