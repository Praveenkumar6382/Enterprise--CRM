import { useState } from "react";

function TaskForm({ onSubmit,initialData }) {
 const [form, setForm] = useState(
  initialData || {
    title: "",
    description: "",
    assignedTo: "",
    lead: "",
    priority: "Low",
    dueDate: "",
    reminderDate: "",
  }
);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-4"
    >
      <input
        name="title"
        placeholder="Task Title"
        className="w-full border p-3 rounded"
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        className="w-full border p-3 rounded"
        onChange={handleChange}
      />

      <input
        name="assignedTo"
        placeholder="Assigned User Id"
        className="w-full border p-3 rounded"
        onChange={handleChange}
      />

      <input
        name="lead"
        placeholder="Lead Id"
        className="w-full border p-3 rounded"
        onChange={handleChange}
      />

      <select
 name="priority"
 value={form.priority}
 onChange={handleChange}
 className="w-full border p-3 rounded"
>
<option value="Low">Low</option>
<option value="Medium">Medium</option>
<option value="High">High</option>
</select>

      <input
        type="date"
        name="dueDate"
        className="w-full border p-3 rounded"
        onChange={handleChange}
      />

      <input
        type="datetime-local"
        name="reminderDate"
        className="w-full border p-3 rounded"
        onChange={handleChange}
      />

      <button className="bg-blue-600 text-white w-full p-3 rounded">
        Save Task
      </button>
    </form>
  );
}

export default TaskForm;