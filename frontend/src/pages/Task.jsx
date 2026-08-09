import { useEffect, useState } from "react";
import axios from "axios";
import TaskCard from "../components/TaskCard";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Task() {
  const [tasks, setTasks] = useState([]);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
     

      setTasks(res.data.data);
    } catch (err) {
    toast.error(err);
    }
  };

  const editTask = (id) => {
    navigate(`/edit-task/${id}`);
  };

  const completeTask = async (id) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/tasks/${id}/complete`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Task Completed")

      fetchTasks();
    } catch (err) {
      toast.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/tasks/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("Task Deleted")

      fetchTasks();
    } catch (err) {
      toast.error(err);
    }
  };

 return (
  <div className="min-h-screen bg-gray-100 p-8">
    {/* Header */}
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Task Management
        </h1>
        <p className="text-gray-500 mt-1">
          Manage, track and monitor all assigned tasks.
        </p>
      </div>

      <Link
        to="/add-task"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg font-semibold transition"
      >
        + Create Task
      </Link>
    </div>

    {/* Statistics */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

      <div className="bg-white rounded-2xl shadow p-6">
        <p className="text-gray-500">Total Tasks</p>
        <h2 className="text-3xl font-bold mt-2">
          {tasks.length}
        </h2>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <p className="text-gray-500">Pending</p>
        <h2 className="text-3xl font-bold text-orange-500 mt-2">
          {tasks.filter(t => t.status !== "Completed").length}
        </h2>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <p className="text-gray-500">Completed</p>
        <h2 className="text-3xl font-bold text-green-600 mt-2">
          {tasks.filter(t => t.status === "Completed").length}
        </h2>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <p className="text-gray-500">High Priority</p>
        <h2 className="text-3xl font-bold text-red-600 mt-2">
          {tasks.filter(t => t.priority === "High").length}
        </h2>
      </div>

    </div>

    {/* Task Cards */}

    {tasks.length === 0 ? (
      <div className="bg-white rounded-xl shadow p-16 text-center">

        <h2 className="text-2xl font-bold text-gray-700">
          No Tasks Found
        </h2>

        <p className="text-gray-500 mt-2">
          Create your first task to get started.
        </p>

      </div>
    ) : (
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onUpdate={editTask}
            onComplete={completeTask}
            onDelete={deleteTask}
          />
        ))}
      </div>
    )}
  </div>
);
}

export default Task;