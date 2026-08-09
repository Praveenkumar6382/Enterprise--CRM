import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import TaskForm from "../components/TaskForm";
import { toast } from "react-toastify";
function EditTask() {

  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [task, setTask] = useState(null);

  useEffect(() => {
    fetchTask();
  }, []);

  const fetchTask = async () => {
  try {
    const res = await axios.get(
      `http://localhost:5000/api/tasks/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("Edit Task Response:", res.data);

    setTask(res.data.data); // we'll fix this after checking
  } catch (err) {
    console.log(err);
  }
};

  const updateTask = async (data) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast.success("Task Updated");

    navigate("/task");
  };

  if (!task) return <h2>Loading...</h2>;

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5">
        Edit Task
      </h1>

      <TaskForm
        initialData={task}
        onSubmit={updateTask}
      />
    </div>
  );
}

export default EditTask;