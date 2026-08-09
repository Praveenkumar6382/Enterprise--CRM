import { useEffect, useState } from "react";
import axios from "../../../backend/services/axiosInstance";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("/users").then((res) => {
      setUsers(res.data);
    });
  }, []);

  return (
    <div
      className="
        p-4
        sm:p-6
        lg:p-8
        bg-slate-100
        min-h-screen
      "
    >
      {/* Header */}
      <h2
        className="
          text-xl
          sm:text-2xl
          font-bold
          text-slate-800
          mb-6
        "
      >
        User Management
      </h2>

      {/* Table Container */}
      <div
        className="
          bg-white
          rounded-xl
          shadow-md
          overflow-x-auto
        "
      >
        <table
          className="
            w-full
            min-w-[600px]
            text-left
            border-collapse
          "
        >
          <thead>
            <tr
              className="
                bg-slate-200
                text-slate-700
                text-sm
                sm:text-base
              "
            >
              <th className="px-4 py-3">Name</th>

              <th className="px-4 py-3">Email</th>

              <th className="px-4 py-3">Role</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr
                key={u._id}
                className="
                  border-b
                  hover:bg-slate-50
                  transition
                "
              >
                <td
                  className="
                    px-4
                    py-3
                    text-slate-800
                  "
                >
                  {u.name}
                </td>

                <td
                  className="
                    px-4
                    py-3
                    text-slate-600
                  "
                >
                  {u.email}
                </td>

                <td
                  className="
                    px-4
                    py-3
                  "
                >
                  <span
                    className="
                      px-3
                      py-1
                      rounded-full
                      text-xs
                      sm:text-sm
                      bg-green-100
                      text-green-700
                      font-medium
                    "
                  >
                    {u.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}

      {users.length === 0 && (
        <div
          className="
            mt-5
            bg-white
            rounded-xl
            shadow
            p-8
            text-center
            text-slate-500
          "
        >
          No users found.
        </div>
      )}
    </div>
  );
}

export default Users;
