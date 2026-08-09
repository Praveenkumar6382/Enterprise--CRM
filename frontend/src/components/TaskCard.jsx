import { Link } from "react-router-dom";

function TaskCard({ task,onUpdate, onComplete, onDelete }) {
  return (
<div className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-200 transition duration-300 p-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">{task.title}</h2>

        <span
          className={`px-3 py-1 rounded-full text-sm ${
            task.priority === "High"
              ? "bg-red-100 text-red-600"
              : task.priority === "Medium"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {task.priority}
        </span>
      </div>

      <p className="mt-3 text-gray-600">{task.description}</p>

      <div className="mt-4 space-y-2 text-sm">

        <p>
          <strong>Assigned To:</strong>{" "}
          {task.assignedTo?.name || "Not Assigned"}
        </p>

        <p>
          <strong>Lead:</strong>{" "}
          {task.lead?.name || "No Lead"}
        </p>

        <p>
          <strong>Due Date:</strong>{" "}
          {task.dueDate
            ? new Date(task.dueDate).toLocaleDateString()
            : "No Due Date"}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          <span
            className={
              task.status === "Completed"
                ? "text-green-600 font-bold"
                : "text-orange-600 font-bold"
            }
          >
            {task.status}
          </span>
        </p>

      </div>

      <div className="flex justify-between mt-6">

<button
onClick={() => onUpdate(task._id)}
className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
>
Edit
</button>

{task.status !== "Completed" && (
<button
onClick={() => onComplete(task._id)}
className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
>
Complete
</button>
)}

<button
onClick={() => onDelete(task._id)}
className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
>
Delete
</button>

</div>
    </div>
  );
}

export default TaskCard;