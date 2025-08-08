import React from "react";
import DeleteIcon from "../../icon/DeleteIcon";

export default function TaskCard({
  task,
  editingTaskId,
  editedTaskName,
  setEditedTaskName,
  handleEdit,
  handleSaveEdit,
  handleCancelEdit,
  handleStart,
  handleStop,
  handleDelete,
  formatTime,
}) {
  const isEditing = editingTaskId === task.id;

  return (
    <div className="bg-olive p-4 rounded">
      {isEditing ? (
        <div className="mb-2">
          <input
            className="bg-olive text-deepgreen p-2 rounded w-full mb-2 text-sm"
            value={editedTaskName}
            onChange={(e) => setEditedTaskName(e.target.value)}
          />
          <div className="flex gap-2">
            <button
              onClick={() => handleSaveEdit(task.id)}
              className="bg-green-600 text-white px-3 py-1 rounded text-sm"
            >
              Save
            </button>
            <button
              onClick={handleCancelEdit}
              className="bg-deepgreen text-olive px-3 py-1 rounded text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <h3 className="text-deepgreen text-lg font-semibold">{task.name}</h3>
          <button
            onClick={() => handleEdit(task)}
            className="text-sm text-green underline mt-1"
          >
            Edit
          </button>
        </>
      )}

      <p className="text-sm text-yellow">
        Time Spent: {formatTime(task.timeSpent)}
      </p>

      {task.reminder && (
        <p className="text-sm text-deepgreen">
          Reminder: {new Date(task.reminder).toLocaleString()}
        </p>
      )}

      <div className="mt-2 flex gap-2">
        <button
          onClick={() => handleStart(task.id)}
          className="bg-green px-3 py-1 rounded text-white text-sm disabled:opacity-50"
          disabled={task.isRunning}
        >
          Start
        </button>
        <button
          onClick={() => handleStop(task.id)}
          className="bg-red px-3 py-1 rounded text-white text-sm disabled:opacity-50"
          disabled={!task.isRunning}
        >
          Stop
        </button>
        <button
          onClick={() => handleDelete(task.id)}
          className="flex items-center gap-1 px-3 py-1 rounded text-sm text-white bg-red-600"
        >
          <DeleteIcon />
          Delete
        </button>
      </div>
    </div>
  );
}