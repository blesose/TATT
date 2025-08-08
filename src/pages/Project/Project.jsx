

// import React, { useEffect, useState } from "react";
// import ProjectForm from "./ProjectForm";
// import ProjectList from "./ProjectList";
// import ProjectChart from "./ProjectChart";
// // import { getDaysLeft } from "./utility";
// import jsPDF from "jspdf";
// import "jspdf-autotable";


// const Project = () => {
//   const [projects, setProjects] = useState(() => {
//     const saved = localStorage.getItem("projects");
//     return saved ? JSON.parse(saved) : [];
//   });
//   const [showForm, setShowForm] = useState(false);

//   useEffect(() => {
//     localStorage.setItem("projects", JSON.stringify(projects));
//   }, [projects]);

//   const handleAddProject = (project) => {
//     const newProject = {
//       ...project,
//       id: Date.now(),
//       createdAt: new Date().toISOString(),
//     };
//     setProjects([newProject, ...projects]);
//     setShowForm(false);
//   };

//   const handleDelete = (id) => {
//     setProjects(projects.filter((p) => p.id !== id));
//   };

//   const handleExportPDF = () => {
//     const doc = new jsPDF();
//     doc.text("Project List", 14, 10);
//     doc.autoTable({
//       head: [["Name", "Description", "Deadline", "Created At"]],
//       body: projects.map((proj) => [
//         proj.name,
//         proj.description,
//         proj.deadline ? new Date(proj.deadline).toLocaleString() : "None",
//         new Date(proj.createdAt).toLocaleString(),
//       ]),
//     });
//     doc.save("projects.pdf");
//   };

//   return (
//     <div className="bg-lightcream p-4 space-y-6">
//       <div className=" flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-deepgreen dark:text-deepgreen">
//           Projects
//         </h1>
//         <button
//           onClick={() => setShowForm(!showForm)}
//           className="bg-deepgreen text-lightcream px-4 py-2 rounded hover:bg-olive"
//         >
//           {showForm ? "Cancel" : "Add Project"}
//         </button>
//       </div>

//       {showForm && <ProjectForm onAddProject={handleAddProject} />}

//       <ProjectChart projects={projects} handleExportPDF={handleExportPDF} />
//       <ProjectList projects={projects} handleDelete={handleDelete} />
//     </div>
//   );
// };

// export default Project;

import React, { useEffect, useState, useRef } from "react";
import ProjectForm from "./ProjectForm";
import ProjectList from "./ProjectList";
import ProjectChart from "./ProjectChart";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Project = () => {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("projects");
    return saved ? JSON.parse(saved) : [];
  });
  const [showForm, setShowForm] = useState(false);
  const reportRef = useRef(); // ref for the export area

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const handleAddProject = (project) => {
    const newProject = {
      ...project,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    setProjects([newProject, ...projects]);
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const handleExportPDF = () => {
    const input = reportRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("projects.pdf");
    });
  };

  return (
    <div className="bg-lightcream p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-deepgreen dark:text-deepgreen">
          Projects
        </h1>
        <div className="flex gap-2">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-deepgreen text-lightcream px-4 py-2 rounded hover:bg-olive"
          >
            {showForm ? "Cancel" : "Add Project"}
          </button>
          <button
            onClick={handleExportPDF}
            className="bg-olive text-lightcream px-4 py-2 rounded hover:bg-deepgreen"
          >
            Download PDF
          </button>
        </div>
      </div>

      {showForm && <ProjectForm onAddProject={handleAddProject} />}

      {/* Export area */}
      <div ref={reportRef}>
        <ProjectChart projects={projects} />
        <ProjectList projects={projects} handleDelete={handleDelete} />
      </div>
    </div>
  );
};

export default Project;
