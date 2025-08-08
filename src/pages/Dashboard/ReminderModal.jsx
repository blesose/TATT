import React from "react";

export default function ReminderModal({ modalTask, onSnooze, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-orange p-6 rounded shadow-md max-w-sm w-[90%] animate-bounce">
        <h3 className="text-lg font-bold mb-2">⏰ Reminder</h3>
        <p className=" mb-4">{modalTask.name}</p>
        <div className="flex flex-col sm:flex-row justify-end gap-2">
          <button
            onClick={onSnooze}
            className="bg-yellow px-4 py-1 rounded w-full sm:w-auto text-sm"
          >
            Snooze 5m
          </button>
          <button
            onClick={onClose}
            className="bg-deepgreen px-4 py-1 rounded w-full sm:w-auto text-sm"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}