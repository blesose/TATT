// import React from "react";
// import ProjectCard from "./ProjectCard";

// const ProjectList = ({ projects, handleDelete }) => {
//   return (
//     <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//       {projects.map((proj) => (
//         <ProjectCard key={proj.id} proj={proj} handleDelete={handleDelete} />
//       ))}
//     </div>
//   );
// };

// export default ProjectList;

import React from "react";
import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, handleDelete }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((proj) => (
        <ProjectCard key={proj.id} project={proj} onDelete={handleDelete} />
      ))}
    </div>
  );
};

export default ProjectList;
