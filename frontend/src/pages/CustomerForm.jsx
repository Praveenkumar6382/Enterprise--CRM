
import { useEffect, useState } from "react";
import axios from "axios";

function CustomerForm({
  fetchCustomers,
  editingCustomer,
  setEditingCustomer
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [stage, setStage] = useState("Lead");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (editingCustomer) {
      setName(editingCustomer.name);
      setEmail(editingCustomer.email);
      setPhone(editingCustomer.phone);
      setStage(editingCustomer.stage);
    }
  }, [editingCustomer]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!token) {
        console.log("No authentication token found");
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      if (editingCustomer) {
        await axios.put(
          `http://localhost:5000/api/customers/${editingCustomer._id}`,
          {
            name,
            email,
            phone,
            stage
          },
          config
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/customers",
          {
            name,
            email,
            phone,
            stage
          },
          config
        );
      }

      setName("");
      setEmail("");
      setPhone("");
      setStage("Lead");
      setEditingCustomer(null);

      fetchCustomers();

    } catch (err) {
      console.error(
        "Customer save error:",
        err.response?.data || err.message
      );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mb-5">
      <form onSubmit={handleSubmit}>
        <h4 className="text-xl font-semibold text-slate-800 mb-5">
          {editingCustomer ? "Edit Customer" : "Add Customer"}
        </h4>

        {/* Name */}
        <input
          className="w-full px-4 py-2 mb-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {/* Email */}
        <input
          className="w-full px-4 py-2 mb-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Phone */}
        <input
          className="w-full px-4 py-2 mb-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        {/* Stage */}
        <select
          className="w-full px-4 py-2 mb-5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={stage}
          onChange={(e) => setStage(e.target.value)}
        >
          <option value="Lead">Lead</option>
          <option value="Contacted">Contacted</option>
          <option value="Proposal">Proposal</option>
          <option value="Won">Won</option>
          <option value="Lost">Lost</option>
        </select>

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition"
          >
            {editingCustomer ? "Update" : "Add"}
          </button>

          {editingCustomer && (
            <button
              type="button"
              className="bg-slate-500 hover:bg-slate-600 text-white px-5 py-2 rounded-lg font-medium transition"
              onClick={() => setEditingCustomer(null)}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default CustomerForm;
