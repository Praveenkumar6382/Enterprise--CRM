import axios from "axios";
import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { toast } from "react-toastify";

function AddTask() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const createTask = async (task) => {
    try {
      await axios.post(
        "http://localhost:5000/api/tasks",
        task,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Task Created");

      navigate("/task");
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5">
        Add Task
      </h1>

      <TaskForm onSubmit={createTask} />
    </div>
  );
}

export default AddTask;