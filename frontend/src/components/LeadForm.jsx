import { useState } from "react";
import axios from "axios";
import { FaPlus } from "react-icons/fa";
import { toast } from "react-toastify";

function LeadForm({ fetchLeads }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    value: "",
    priority: "Medium",
  });

  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/leads", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setForm({
        name: "",
        email: "",
        phone: "",
        value: "",
        priority: "Medium",
      });

      fetchLeads();

      toast.success("Lead Added Successfully");
    } catch (error) {
      console.log(error);
      toast.error("Error Adding Lead");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow border-0 mb-6">
      <div className="p-6">
        <h4 className="text-xl font-semibold mb-6 text-slate-800">
          Add New Lead
        </h4>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Name */}
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Enter Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              required
            />

            {/* Email */}
            <input
              type="email"
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Enter Email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              required
            />

            {/* Phone */}
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Enter Phone"
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value,
                })
              }
              required
            />

            {/* Deal Value */}
            <input
              type="number"
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Deal Value"
              value={form.value}
              onChange={(e) =>
                setForm({
                  ...form,
                  value: e.target.value,
                })
              }
            />

            {/* Priority */}
            <select
              className="w-full px-4 py-2 border rounded-lg"
              value={form.priority}
              onChange={(e) =>
                setForm({
                  ...form,
                  priority: e.target.value,
                })
              }
            >
              <option value="Low">Low</option>

              <option value="Medium">Medium</option>

              <option value="High">High</option>
            </select>
          </div>

          <button
            disabled={loading}
            className="
              mt-5
              flex items-center gap-2
              bg-blue-600 
              hover:bg-blue-700
              disabled:bg-gray-400
              text-white
              px-5 py-2
              rounded-lg
              font-medium
            "
            type="submit"
          >
            <FaPlus />

            {loading ? "Adding..." : "Add Lead"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LeadForm;
