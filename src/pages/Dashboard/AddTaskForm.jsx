import React from "react";

export default function AddTaskForm({
  taskName,
  reminders,
  setTaskName,
  handleReminderChange,
  handleAddTask,
}) {
  return (
    <div className="mb-4 flex flex-col sm:flex-row gap-2">
      <input
        className=" p-2 rounded text-deepgreen border border-olive w-full text-sm md:text-base"
        type="text"
        placeholder="New task name"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <input
        type="datetime-local"
        className="bg-olive text-white p-2 rounded border border-grey"
        value={reminders[taskName] || ""}
        onChange={handleReminderChange}
      />
      <button
        onClick={handleAddTask}
        className="bg-deepgreen text-white px-4 py-2 rounded"
      >
        Add Task
      </button>
    </div>
  );
}