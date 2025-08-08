// import React from 'react'
// function ProjectCard({ project, onDelete }) {
//   const isPastDeadline = (deadline) =>
//     deadline && new Date(deadline) < new Date();

//   return (
//     <div className="bg-[#2A2A3D] p-4 rounded">
//       <h3 className="text-lg font-semibold">{project.name}</h3>
//       <p className="text-gray-400 text-sm">{project.description}</p>

//       {project.deadline && (
//         <p
//           className={`text-sm ${
//             isPastDeadline(project.deadline)
//               ? "text-red-400"
//               : "text-yellow-300"
//           }`}
//         >
//           Deadline: {new Date(project.deadline).toLocaleString()}
//         </p>
//       )}

//       <p className="text-gray-500 text-xs">
//         Created: {new Date(project.createdAt).toLocaleString()}
//       </p>

//       <button
//         onClick={() => onDelete(project.id)}
//         className="mt-2 bg-red-600 text-white px-3 py-1 rounded"
//       >
//         Delete
//       </button>
//     </div>
//   );
// };

// export default ProjectCard;

import React from "react";
import { getDaysLeft } from "./utility";
import DeleteIcon from "../../icon/DeleteIcon";

function ProjectCard({ project, onDelete }) {
  const daysLeft = getDaysLeft(project.deadline);
  const isPastDeadline = daysLeft < 0;

  return (
    <div className="bg-orange p-4 rounded">
      <h3 className="text-lg font-semibold text-deepgreen">{project.name}</h3>
      <p className="text-lightcream text-sm">{project.description}</p>

      {project.deadline && (
        <p
          className={`text-sm ${
            isPastDeadline ? "text-red" : "text-yellow"
          }`}
        >
          Deadline: {new Date(project.deadline).toLocaleString()} ({
            isPastDeadline ? "Overdue" : `${daysLeft} day(s) left`
          })
        </p>
      )}

      <p className="text-grey text-xs">
        Created: {new Date(project.createdAt).toLocaleString()}
      </p>

      <button
        onClick={() => onDelete(project.id)}
        className="mt-2 bg-red text-lightcream px-3 py-1 rounded flex"
      >
        Delete<DeleteIcon />
      </button>
    </div>
  );
}

export default ProjectCard;
