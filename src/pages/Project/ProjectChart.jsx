// import React from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
// } from "recharts";

// const ProjectChart = ({ projects, handleExportPDF }) => {
//   const chartData = Object.values(
//     projects.reduce((acc, project) => {
//       acc[project.date] = acc[project.date] || { date: project.date, count: 0 };
//       acc[project.date].count += 1;
//       return acc;
//     }, {})
//   );

//   return (
//     <div className="bg-white dark:bg-[#2B463C] p-4 rounded-2xl shadow">
//       <div className="flex justify-between items-center mb-2">
//         <h2 className="text-xl font-semibold text-gray-800 dark:text-[#F4F1E9]">
//           Projects Overview
//         </h2>
//         <button
//           onClick={handleExportPDF}
//           className="bg-[#688F48] text-white px-4 py-1 rounded hover:bg-[#5a7c3b]"
//         >
//           Export PDF
//         </button>
//       </div>
//       <ResponsiveContainer width="100%" height={250}>
//         <BarChart data={chartData}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="date" stroke="#8884d8" />
//           <YAxis allowDecimals={false} />
//           <Tooltip />
//           <Bar dataKey="count" fill="#B1D182" />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default ProjectChart;
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const ProjectChart = ({ projects, handleExportPDF }) => {
  const chartData = Object.values(
    projects.reduce((acc, project) => {
      const date = new Date(project.createdAt).toLocaleDateString();
      acc[date] = acc[date] || { date, count: 0 };
      acc[date].count += 1;
      return acc;
    }, {})
  );

  return (
    <div className="bg-olive dark:bg-lightcream p-4 rounded-2xl shadow">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold text-deepgreen dark:text-deepgreen">
          Projects Overview
        </h2>
        {/* <button
          onClick={handleExportPDF}
          className="bg-deepgreen text-lightcream px-4 py-1 rounded hover:bg-orange"
        >
          Export PDF
        </button> */}
      </div>
      <ResponsiveContainer width="70%" height={250}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" stroke="olive" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill="#B1D182" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProjectChart;