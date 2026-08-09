import { useEffect, useState } from "react";
import axios from "axios";

import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import socket from "../socket/socket";

import {
  FaUser,
  FaHandshake,
  FaFileAlt,
  FaTrophy,
  FaTimesCircle,
  FaCheckCircle,
  FaBalanceScale,
} from "react-icons/fa";

function Pipeline() {
  const token = localStorage.getItem("token");

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const stages = [
    {
      name: "New",
      icon: <FaUser />,
      color: "bg-blue-100 text-blue-700 border-blue-300",
    },
    {
      name: "Contacted",
      icon: <FaHandshake />,
      color: "bg-yellow-100 text-yellow-700 border-yellow-300",
    },
    {
      name: "Qualified",
      icon: <FaCheckCircle />,
      color: "bg-indigo-100 text-indigo-700 border-indigo-300",
    },
    {
      name: "Proposal",
      icon: <FaFileAlt />,
      color: "bg-purple-100 text-purple-700 border-purple-300",
    },
    {
      name: "Negotiation",
      icon: <FaBalanceScale />,
      color: "bg-orange-100 text-orange-700 border-orange-300",
    },
    {
      name: "Won",
      icon: <FaTrophy />,
      color: "bg-green-100 text-green-700 border-green-300",
    },
    {
      name: "Lost",
      icon: <FaTimesCircle />,
      color: "bg-red-100 text-red-700 border-red-300",
    },
  ];

  useEffect(() => {
    fetchLeads();
  }, []);

  
  useEffect(() => {
    if (!socket) return;
    const handleLeadUpdated = (data) => {
      console.log("🔄 Lead updated through Socket.IO:", data);
      if (!data?.lead) return;
      setLeads((currentLeads) =>
        currentLeads.map((lead) =>
          lead._id === data.lead._id ? { ...lead, ...data.lead } : lead,
        ),
      );
    };
    socket.on("leadUpdated", handleLeadUpdated);
    return () => {
      socket.off("leadUpdated", handleLeadUpdated);
    };
  }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);

      const res = await axios.get("http://localhost:5000/api/leads", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setLeads(res.data.leads);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const updateLeadStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/leads/${id}/status`,
        {
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDragEnd = async (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (destination.droppableId === source.droppableId) return;

    try {
      await axios.put(
        `http://localhost:5000/api/leads/${draggableId}/status`,
        {
          status: destination.droppableId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-bold">
        Loading Pipeline...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Sales Pipeline</h1>

      <DragDropContext direction="horizontal" onDragEnd={handleDragEnd}>
        <div className="flex gap-5 overflow-x-auto pb-4">
          {stages.map((stage) => {
            const stageLeads = leads.filter(
              (lead) => lead.status === stage.name,
            );

            return (
              <div
                key={stage.name}
                className="
                  w-80
                  min-w-[320px]
                  bg-white
                  rounded-xl
                  shadow
                  border
                  min-h-[600px]
                  flex-shrink-0
                "
              >
                <div
                  className={`
                    flex
                    items-center
                    justify-between
                    px-4
                    py-3
                    border-b
                    ${stage.color}
                  `}
                >
                  <div className="flex items-center gap-2">
                    {stage.icon}

                    <span className="font-semibold">{stage.name}</span>
                  </div>

                  <span className="bg-white px-2 py-1 rounded-full text-xs font-bold">
                    {stageLeads.length}
                  </span>
                </div>

                <Droppable droppableId={stage.name}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="
                      p-3
                      space-y-4
                      min-h-[500px]
                    "
                    >
                      {stageLeads.length === 0 && (
                        <div className="text-center text-slate-400 text-sm py-10">
                          📭 Drop Leads Here
                        </div>
                      )}

                      {stageLeads.map((lead, index) => (
                        <Draggable
                          key={lead._id}
                          draggableId={String(lead._id)}
                          index={index}
                        >
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="
                          bg-slate-50
                          border
                          rounded-xl
                          p-4
                          hover:shadow-2xl
                          hover:-translate-y-1
                          transition
                          duration-300
                        "
                            >
                              <h3 className="font-bold text-slate-800 text-lg">
                                👤 {lead.name}
                              </h3>

                              <p className="text-sm text-slate-500 mt-2">
                                📧 {lead.email || "No Email"}
                              </p>

                              <p className="text-sm text-slate-500 mt-1">
                                📱 {lead.phone || "No Phone"}
                              </p>

                              <p className="text-green-600 font-bold mt-2">
                                💰 ₹{lead.value?.toLocaleString() || 0}
                              </p>

                              <p className="text-sm mt-2 font-semibold">
                                ⭐ Priority: {lead.priority || "Medium"}
                              </p>

                              <p className="text-sm text-slate-500 mt-2">
                                Assigned:
                                <span className="font-medium text-slate-700 ml-1">
                                  {lead.assignedTo
                                    ? lead.assignedTo.name
                                    : "Not Assigned"}
                                </span>
                              </p>

                              <p className="text-xs text-slate-400 mt-2">
                                Created:{" "}
                                {new Date(lead.createdAt).toLocaleDateString()}
                              </p>

                              <select
                                value={lead.status}
                                onChange={(e) =>
                                  updateStatus(lead._id, e.target.value)
                                }
                                onMouseDown={(e) => e.stopPropagation()}
                                className="
                          w-full
                          mt-4
                          border
                          rounded-lg
                          px-3
                          py-2
                        "
                              >
                                {stages.map((s) => (
                                  <option key={s.name} value={s.name}>
                                    {s.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                        </Draggable>
                      ))}

                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
}

export default Pipeline;
