import { useEffect, useState } from "react";
import axios from "axios";
import LeadForm from "../components/LeadForm";

import {
  FaEdit,
  FaTrash,
  FaUsers,
  FaCheckCircle,
  FaPhoneAlt,
} from "react-icons/fa";


function Leads() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [editingLead, setEditingLead] = useState(null);

  const token = localStorage.getItem("token");


  const fetchLeads = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/leads",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLeads(res.data.leads || res.data);

    } catch (error) {
      console.error(error);
    }
  };


  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/leads/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchLeads();

    } catch (error) {
      console.error(error);
    }
  };


  const deleteLead = async (id) => {

    if (!window.confirm("Are you sure you want to delete?"))
      return;


    try {

      await axios.delete(
        `http://localhost:5000/api/leads/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchLeads();

    } catch (error) {
      console.error(error);
    }
  };


  useEffect(() => {
    fetchLeads();
  }, []);



  const filteredLeads = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase())
  );


  return (

    <div className="p-6">


      <h2 className="
        text-2xl
        font-bold
        text-slate-800
        mb-6
      ">
        Lead Management
      </h2>



      {/* KPI CARDS */}
      
      <div className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-5
        mb-6
      ">


        {/* Total Leads */}
        <div className="
          bg-blue-600
          text-white
          rounded-xl
          shadow
          p-6
          text-center
        ">
          <FaUsers size={30} className="mx-auto mb-3" />

          <h5 className="text-lg">
            Total Leads
          </h5>

          <h2 className="text-3xl font-bold">
            {leads.length}
          </h2>
        </div>



        {/* Won Leads */}
        <div className="
          bg-green-600
          text-white
          rounded-xl
          shadow
          p-6
          text-center
        ">

          <FaCheckCircle
            size={30}
            className="mx-auto mb-3"
          />

          <h5 className="text-lg">
            Won Leads
          </h5>

          <h2 className="text-3xl font-bold">
            {
              leads.filter(
                (l) => l.status === "Won"
              ).length
            }
          </h2>

        </div>




        {/* Contacted */}
        <div className="
          bg-yellow-400
          text-slate-900
          rounded-xl
          shadow
          p-6
          text-center
        ">

          <FaPhoneAlt
            size={30}
            className="mx-auto mb-3"
          />

          <h5 className="text-lg">
            Contacted
          </h5>

          <h2 className="text-3xl font-bold">

            {
              leads.filter(
                (l) => l.status === "Contacted"
              ).length
            }

          </h2>

        </div>


      </div>





      {/* ADD LEAD */}
      <LeadForm fetchLeads={fetchLeads} />






      {/* SEARCH */}
      <div className="
        bg-white
        rounded-xl
        shadow
        p-5
        mb-6
      ">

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
          placeholder="Search Leads..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

      </div>






      {/* TABLE */}
      <div className="
        bg-white
        rounded-xl
        shadow
        p-6
      ">


        <h4 className="
          text-xl
          font-semibold
          mb-5
        ">
          Lead List
        </h4>



        <div className="overflow-x-auto">


          <table className="
            w-full
            text-left
            border-collapse
          ">


            <thead>

              <tr className="
                bg-slate-900
                text-white
              ">

                <th className="p-3">
                  Name
                </th>

                <th className="p-3">
                  Email
                </th>

                <th className="p-3">
                  Phone
                </th>

                <th className="p-3">
                  Status
                </th>

                <th className="p-3">
                  Action
                </th>

              </tr>

            </thead>



            <tbody>


              {filteredLeads.map((lead)=>(

                <tr
                  key={lead._id}
                  className="
                    border-b
                    hover:bg-slate-50
                  "
                >


                  <td className="p-3">
                    {lead.name}
                  </td>


                  <td className="p-3">
                    {lead.email}
                  </td>


                  <td className="p-3">
                    {lead.phone}
                  </td>



                  <td className="p-3">

                    <select
                      className="
                        px-3
                        py-2
                        border
                        rounded-lg
                        focus:outline-none
                      "
                      value={lead.status}
                      onChange={(e)=>
                        updateStatus(
                          lead._id,
                          e.target.value
                        )
                      }
                    >

                      <option value="New">
                        New
                      </option>

                      <option value="Contacted">
                        Contacted
                      </option>

                      <option value="Won">
                        Won
                      </option>

                      <option value="Lost">
                        Lost
                      </option>


                    </select>


                  </td>



                  <td className="p-3">


                    <button
                      className="
                        bg-yellow-400
                        hover:bg-yellow-500
                        p-2
                        rounded-lg
                        mr-2
                      "
                      onClick={() =>
                        setEditingLead(lead)
                      }
                    >

                      <FaEdit />

                    </button>



                    <button
                      className="
                        bg-red-600
                        hover:bg-red-700
                        text-white
                        p-2
                        rounded-lg
                      "
                      onClick={() =>
                        deleteLead(lead._id)
                      }
                    >

                      <FaTrash />

                    </button>


                  </td>


                </tr>

              ))}


            </tbody>


          </table>


        </div>


      </div>


    </div>

  );
}


export default Leads;