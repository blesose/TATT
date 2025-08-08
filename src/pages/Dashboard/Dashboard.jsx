// import React, { useState, useEffect } from "react";
// import DeleteIcon from "../../icon/DeleteIcon";
// export default function Dashboard({ tasks, setTasks }) {
//   const [taskName, setTaskName] = useState("");
//   const [reminders, setReminders] = useState({});
//   const [showModal, setShowModal] = useState(false);
//   const [modalTask, setModalTask] = useState(null);
//   const [editingTaskId, setEditingTaskId] = useState(null);
//   const [editedTaskName, setEditedTaskName] = useState("");

//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = new Date();
//       tasks.forEach(task => {
//         if (task.reminder && new Date(task.reminder) <= now && !task.notified) {
//           setModalTask(task);
//           setShowModal(true);
//           const audio = new Audio("/notification.mp3");
//           audio.play();
//           setTasks(prev => prev.map(t => t.id === task.id ? { ...t, notified: true } : t));
//         }
//       });
//     }, 60000);
//     return () => clearInterval(interval);
//   }, [tasks, setTasks]);

//   const handleAddTask = () => {
//     if (!taskName.trim()) return;
//     const newTask = {
//       id: Date.now(),
//       name: taskName,
//       isRunning: false,
//       timeSpent: 0,
//       startTime: null,
//       logs: [],
//       reminder: reminders[taskName] || null,
//       notified: false,
//     };
//     setTasks([...tasks, newTask]);
//     setTaskName("");
//     setReminders(prev => {
//       const updated = { ...prev };
//       delete updated[taskName];
//       return updated;
//     });
//   };

//   const handleReminderChange = (e) => {
//     setReminders({ ...reminders, [taskName]: e.target.value });
//   };

//   const handleStart = (id) => {
//     setTasks(
//       tasks.map((task) =>
//         task.id === id && !task.isRunning
//           ? { ...task, isRunning: true, startTime: Date.now() }
//           : task
//       )
//     );
//   };

//   const handleStop = (id) => {
//     setTasks(
//       tasks.map((task) => {
//         if (task.id === id && task.isRunning) {
//           const now = Date.now();
//           const timeDiff = Math.floor((now - task.startTime) / 1000);
//           const newLog = { start: new Date(task.startTime), end: new Date(now) };
//           return {
//             ...task,
//             isRunning: false,
//             timeSpent: task.timeSpent + timeDiff,
//             startTime: null,
//             logs: [...task.logs, newLog],
//           };
//         }
//         return task;
//       })
//     );
//   };

//   const handleDelete = (id) => {
//     setTasks(tasks.filter(task => task.id !== id));
//   };

//   const handleSnooze = () => {
//     if (modalTask) {
//       const snoozeTime = new Date(Date.now() + 5 * 60 * 1000);
//       setTasks(tasks.map(t =>
//         t.id === modalTask.id ? { ...t, reminder: snoozeTime.toISOString(), notified: false } : t
//       ));
//       setShowModal(false);
//       setModalTask(null);
//     }
//   };

//   const handleCloseModal = () => {
//     setShowModal(false);
//     setModalTask(null);
//   };

//   const formatTime = (seconds) => {
//     const hrs = Math.floor(seconds / 3600);
//     const mins = Math.floor((seconds % 3600) / 60);
//     const secs = seconds % 60;
//     return `${hrs}h ${mins}m ${secs}s`;
//   };

//   const handleEdit = (task) => {
//     setEditingTaskId(task.id);
//     setEditedTaskName(task.name);
//   };

//   const handleSaveEdit = (id) => {
//     setTasks(tasks.map(t => t.id === id ? { ...t, name: editedTaskName } : t));
//     setEditingTaskId(null);
//     setEditedTaskName("");
//   };

//   const handleCancelEdit = () => {
//     setEditingTaskId(null);
//     setEditedTaskName("");
//   };

//   // Weekly summary
//   const now = new Date();
//   const sevenDaysAgo = new Date(now);
//   sevenDaysAgo.setDate(now.getDate() - 7);

//   const weeklyTasks = tasks.filter(task =>
//     task.logs.some(log => new Date(log.end) >= sevenDaysAgo)
//   );
//   const runningTasks = weeklyTasks.filter(t => t.isRunning);
//   const tasksWithReminders = weeklyTasks.filter(t => t.reminder);
//   const completedTasks = weeklyTasks.filter(t => !t.isRunning && t.timeSpent > 0);


//   return (
//   <div className=" bg-lightcream px-4 py-6 max-w-7xl mx-auto w-full">
//   <h2 className="text-deepgreen text-xl md:text-2xl font-bold mb-4">Dashboard</h2>

//   {/* Weekly Summary */}
//   <div className="mb-6">
//     <h3 className="text-olive text-lg md:text-xl font-semibold mb-2 text-white">📅 Weekly Summary</h3>
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
//           {[
//   {
//     label: "Active This Week",
//     value: weeklyTasks.length,
//     iconColor: "text-red",
//     path: "M9 12h6m-6 4h6m2 4H7a2 2 0 01-2-2V6a2 2 0 012-2h6l5 5v11a2 2 0 01-2 2z",
//   },
//   {
//     label: "Running Now",
//     value: runningTasks.length,
//     iconColor: "text-orange",
//     path: "M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z",
//   },
//   {
//     label: "With Reminders",
//     value: tasksWithReminders.length,
//     iconColor: "text-yellow",
//     path: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
//   },
//   {
//     label: "Completed",
//     value: completedTasks.length,
//     iconColor: "text-green",
//     path: "M5 13l4 4L19 7",
//   }
// ].map(({ label, value, iconColor, path }, i) => (
//   <div key={i} className="bg-olive border border-grey rounded p-4 flex flex-col items-center transition transform hover:scale-105 hover:-translate-y-1 duration-300 ease-in-out">
//     <svg className={`w-6 h-6 mb-2 ${iconColor}`} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" d={path} />
//     </svg>
//     <p className="text-grey text-xl font-bold">{value}</p>
//     <p className="text-deepgreen text-sm text-center">{label}</p>
//   </div>
// ))}
 
//     </div>
//   </div>

//   {/* Add Task Form */}
//   <div className="mb-4 flex flex-col sm:flex-row gap-2">
//     <input
//       className="bg- p-2 rounded text-deepgreen border border-olive w-full text-sm md:text-base"
//       type="text"
//       placeholder="New task name"
//       value={taskName}
//       onChange={(e) => setTaskName(e.target.value)}
//     />
//     <input
//       type="datetime-local"
//       className="bg-olive p-2 rounded text-deepgreen border border-grey w-full sm:w-auto text-sm md:text-base"
//       value={reminders[taskName] || ""}
//       onChange={handleReminderChange}
//     />
//     <button onClick={handleAddTask} className="bg-deepgreen px-4 py-2 rounded  w-full sm:w-auto text-sm md:text-base">
//       Add Task
//     </button>
//   </div>

//   {/* Task Cards */}
//   <div className="grid gap-4">
//     {tasks.map((task) => (
//       <div key={task.id} className="bg-olive p-4 rounded">
//         {editingTaskId === task.id ? (
//           <div className="mb-2">
//             <input
//               className="bg-olive text-deepgreen p-2 rounded w-full mb-2 text-sm"
//               value={editedTaskName}
//               onChange={(e) => setEditedTaskName(e.target.value)}
//             />
//             <div className="flex flex-col sm:flex-row gap-2">
//               <button onClick={() => handleSaveEdit(task.id)} className="bg-green-600 text-white px-3 py-1 rounded w-full sm:w-auto text-sm">Save</button>
//               <button onClick={handleCancelEdit} className="bg-deepgreen text-olive px-3 py-1 rounded w-full sm:w-auto text-sm">Cancel</button>
//             </div>
//           </div>
//         ) : (
//           <>
//             <h3 className=" text-deepgreen text-lg font-semibold">{task.name}</h3>
//             <button onClick={() => handleEdit(task)} className="text-sm text-green underline mt-1">Edit</button>
//           </>
//         )}
//         <p className="text-sm text-yellow">Time Spent: {formatTime(task.timeSpent)}</p>
//         {task.reminder && (
//           <p className="text-sm text-deepgreen">Reminder: {new Date(task.reminder).toLocaleString()}</p>
//         )}
//         <div className="mt-2 grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
//           <button onClick={() => handleStart(task.id)} className="bg-green px-3 py-1 rounded text-white text-sm disabled:opacity-50" disabled={task.isRunning}>Start</button>
//           <button onClick={() => handleStop(task.id)} className="bg-red px-3 py-1 rounded text-white text-sm disabled:opacity-50" disabled={!task.isRunning}>Stop</button>
//           <button onClick={() => handleDelete(task.id)} className="flex px-3 py-1 rounded text-grey text-sm"><DeleteIcon />Delete</button>
//         </div>
//       </div>
//     ))}
//   </div>

//   {/* Reminder Modal */}
//   {showModal && modalTask && (
//     <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
//       <div className="bg-[#2A2A3D] p-6 rounded shadow-lg max-w-sm w-11/12 animate-bounce">
//         <h3 className="text-lg font-bold mb-2">⏰ Reminder</h3>
//         <p className="mb-4">{modalTask.name}</p>
//         <div className="flex flex-col sm:flex-row justify-end gap-2">
//           <button onClick={handleSnooze} className="bg-yellow- px-4 py-1 rounded w-full sm:w-auto text-sm">Snooze 5m</button>
//           <button onClick={handleCloseModal} className="bg-deepgreen px-4 py-1 rounded w-full sm:w-auto text-sm">Dismiss</button>
//         </div>
//       </div>
//     </div>
//   )}
// </div>

//   );
// }



import React, { useState, useEffect } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskCard from "./TaskCard";
import ReminderModal from "./ReminderModal";
import WeeklySummary from "./WeeklySummary";
import { formatTime } from "./formathelp";

export default function Dashboard({ tasks, setTasks }) {
  const [taskName, setTaskName] = useState("");
  const [reminders, setReminders] = useState({});
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedTaskName, setEditedTaskName] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalTask, setModalTask] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      tasks.forEach((task) => {
        if (task.reminder && new Date(task.reminder) <= now && !task.notified) {
          const audio = new Audio("/notification.mp3");
          audio.play();
          setModalTask(task);
          setShowModal(true);
          setTasks((prev) =>
            prev.map((t) =>
              t.id === task.id ? { ...t, notified: true } : t
            )
          );
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [tasks, setTasks]);

  const handleAddTask = () => {
    if (!taskName.trim()) return;
    const newTask = {
      id: Date.now(),
      name: taskName,
      isRunning: false,
      timeSpent: 0,
      startTime: null,
      logs: [],
      reminder: reminders[taskName] || null,
      notified: false,
    };
    setTasks([...tasks, newTask]);
    setTaskName("");
    setReminders((prev) => {
      const updated = { ...prev };
      delete updated[taskName];
      return updated;
    });
  };

  const handleReminderChange = (e) => {
    setReminders({ ...reminders, [taskName]: e.target.value });
  };

  const handleStart = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id && !task.isRunning
          ? { ...task, isRunning: true, startTime: Date.now() }
          : task
      )
    );
  };

  const handleStop = (id) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id && task.isRunning) {
          const now = Date.now();
          const timeDiff = Math.floor((now - task.startTime) / 1000);
          const newLog = {
            start: new Date(task.startTime),
            end: new Date(now),
          };
          return {
            ...task,
            isRunning: false,
            timeSpent: task.timeSpent + timeDiff,
            startTime: null,
            logs: [...task.logs, newLog],
          };
        }
        return task;
      })
    );
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleEdit = (task) => {
    setEditingTaskId(task.id);
    setEditedTaskName(task.name);
  };

  const handleSaveEdit = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, name: editedTaskName } : task
      )
    );
    setEditingTaskId(null);
    setEditedTaskName("");
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setEditedTaskName("");
  };

  const handleSnooze = () => {
    const snoozeTime = new Date(Date.now() + 5 * 60 * 1000);
    setTasks(
      tasks.map((task) =>
        task.id === modalTask.id
          ? {
              ...task,
              reminder: snoozeTime.toISOString(),
              notified: false,
            }
          : task
      )
    );
    setShowModal(false);
    setModalTask(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalTask(null);
  };

  const now = new Date();
  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(now.getDate() - 7);

  const weeklyTasks = tasks.filter((task) =>
    task.logs.some((log) => new Date(log.end) >= sevenDaysAgo)
  );
  const runningTasks = weeklyTasks.filter((t) => t.isRunning);
  const tasksWithReminders = weeklyTasks.filter((t) => t.reminder);
  const completedTasks = weeklyTasks.filter(
    (t) => !t.isRunning && t.timeSpent > 0
  );

  return (
    <div className="bg-lightcream px-8 py-6 max-w-4xl mx-auto">
      <h2 className="text-deepgreen text-2xl font-bold mb-4">Dashboard</h2>

      <WeeklySummary
        weeklyTasks={weeklyTasks}
        runningTasks={runningTasks}
        tasksWithReminders={tasksWithReminders}
        completedTasks={completedTasks}
      />

      <AddTaskForm
        taskName={taskName}
        reminders={reminders}
        setTaskName={setTaskName}
        handleReminderChange={handleReminderChange}
        handleAddTask={handleAddTask}
      />

      <div className="grid gap-4">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            editingTaskId={editingTaskId}
            editedTaskName={editedTaskName}
            setEditedTaskName={setEditedTaskName}
            handleEdit={handleEdit}
            handleSaveEdit={handleSaveEdit}
            handleCancelEdit={handleCancelEdit}
            handleStart={handleStart}
            handleStop={handleStop}
            handleDelete={handleDelete}
            formatTime={formatTime}
          />
        ))}
      </div>

      {showModal && modalTask && (
        <ReminderModal
          modalTask={modalTask}
          onSnooze={handleSnooze}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}


