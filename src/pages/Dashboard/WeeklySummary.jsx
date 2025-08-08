import React from "react";

const statsData = [
  {
    label: "Active This Week",
    iconColor: "text-red",
    path: "M9 12h6m-6 4h6m2 4H7a2 2 0 01-2-2V6a2 2 0 012-2h6l5 5v11a2 2 0 01-2 2z",
    getValue: (tasks) => tasks.length,
  },
  {
    label: "Running Now",
    iconColor: "text-orange",
    path: "M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z",
    getValue: (tasks) => tasks.filter((t) => t.isRunning).length,
  },
  {
    label: "With Reminders",
    iconColor: "text-yellow",
    path: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    getValue: (tasks) => tasks.filter((t) => t.reminder).length,
  },
  {
    label: "Completed",
    iconColor: "text-green",
    path: "M5 13l4 4L19 7",
    getValue: (tasks) => tasks.filter((t) => !t.isRunning && t.timeSpent > 0).length,
  },
];

export default function WeeklySummary({
  weeklyTasks,
  runningTasks,
  tasksWithReminders,
  completedTasks,
}) {
  return (
    <div className="mb-6">
      <h3 className="text-olive text-lg md:text-xl font-semibold mb-2 text-white">
        📅 Weekly Summary
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
        {statsData.map(({ label, iconColor, path, getValue }, i) => (
          <div
            key={i}
            className="bg-olive border border-grey rounded p-4 flex flex-col items-center transition transform hover:scale-105 hover:-translate-y-1 duration-300 ease-in-out"
          >
            <svg
              className={`w-6 h-6 mb-2 ${iconColor}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d={path} />
            </svg>
            <p className="text-grey text-xl font-bold">
              {getValue(
                label === "Running Now"
                  ? runningTasks
                  : label === "With Reminders"
                  ? tasksWithReminders
                  : label === "Completed"
                  ? completedTasks
                  : weeklyTasks
              )}
            </p>
            <p className="text-deepgreen text-sm text-center">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}