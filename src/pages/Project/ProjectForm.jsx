// import React from "react";

// const ProjectForm = ({
//   title,
//   setTitle,
//   description,
//   setDescription,
//   deadline,
//   setDeadline,
//   handleAddProject,
// }) => {
//   return (
//     <div className="bg-white dark:bg-[#688F48] p-4 rounded-2xl shadow space-y-4">
//       <h2 className="text-xl font-semibold text-white">Add New Project</h2>
//       <input
//         type="text"
//         placeholder="Project Title"
//         className="w-full p-2 rounded bg-[#F4F1E9] text-black"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />
//       <textarea
//         placeholder="Description"
//         className="w-full p-2 rounded bg-[#F4F1E9] text-black"
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}
//       ></textarea>
//       <input
//         type="date"
//         className="w-full p-2 rounded bg-[#F4F1E9] text-black"
//         value={deadline}
//         onChange={(e) => setDeadline(e.target.value)}
//       />
//       <button
//         onClick={handleAddProject}
//         className="bg-[#2B463C] hover:bg-[#1f332a] text-white px-4 py-2 rounded transition"
//       >
//         Add Project
//       </button>
//     </div>
//   );
// };

// export default ProjectForm;


import React, { useState } from "react";

const ProjectForm = ({ onAddProject }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;
    onAddProject({ name, description, deadline });
    setName("");
    setDescription("");
    setDeadline("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
        <label htmlFor="" className="text-lg text-olive">Project Name</label>
      <input
        type="text"
        placeholder="Project Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-3 py-2 border rounded text-deepgreen"
      />
      <label htmlFor="" className="text-lg text-olive">Description</label>
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full px-3 py-2 border rounded text-deepgreen"
      />
      <label htmlFor=""className="text-lg text-olive">Date</label>
      <input
        type="datetime-local"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        className="w-full px-3 py-2 border rounded text-deepgreen"
      />
      <button type="submit" className="bg-[#2B463C] text-lightcream px-4 py-2 rounded">
        Save Project
      </button>
    </form>
  );
};

export default ProjectForm;
