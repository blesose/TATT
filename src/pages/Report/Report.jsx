

import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Reports({ tasks }) {
  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}h ${mins}m ${secs}s`;
  };

  const defaultThemes = {
    dark: ["#3E8CFF", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"],
    pastel: ["#A8DADC", "#FBC4AB", "#BDE0FE", "#FFDAC1", "#CDB4DB"],
    neon: ["#39FF14", "#FF073A", "#00FFFF", "#F5FF00", "#FF61F6"],
  };

  const [themeName, setThemeName] = useState(localStorage.getItem("report_theme") || "dark");
  const [customThemes, setCustomThemes] = useState(JSON.parse(localStorage.getItem("custom_theme_list")) || {});
  const [customColors, setCustomColors] = useState(JSON.parse(localStorage.getItem("custom_report_colors")) || defaultThemes.dark);
  const [useCustom, setUseCustom] = useState(localStorage.getItem("use_custom_theme") === "true");
  const [customName, setCustomName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    localStorage.setItem("report_theme", themeName);
  }, [themeName]);

  useEffect(() => {
    localStorage.setItem("custom_report_colors", JSON.stringify(customColors));
  }, [customColors]);

  useEffect(() => {
    localStorage.setItem("use_custom_theme", useCustom);
  }, [useCustom]);

  useEffect(() => {
    localStorage.setItem("custom_theme_list", JSON.stringify(customThemes));
  }, [customThemes]);

  const handleSaveCustomTheme = () => {
    if (!customName.trim()) return;
    const newThemes = { ...customThemes, [customName]: customColors };
    setCustomThemes(newThemes);
    setCustomName("");
  };

  const handleResetTheme = () => {
    setUseCustom(false);
    setThemeName("dark");
    setCustomColors(defaultThemes.dark);
  };

  const exportToPDF = () => {
    const reportSection = document.getElementById("report-content");
    html2canvas(reportSection, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "pt", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 20, 20, pdfWidth - 40, pdfHeight - 40);
      pdf.save("task_report.pdf");
    });
  };

  const now = new Date();
  const from = startDate ? new Date(startDate) : new Date(now.setDate(now.getDate() - 7));
  const to = endDate ? new Date(endDate) : new Date();

  const filteredLogs = tasks.map((task) => {
    const totalSeconds = task.logs
      .filter((log) => new Date(log.end) >= from && new Date(log.end) <= to)
      .reduce((sum, log) => sum + (new Date(log.end) - new Date(log.start)) / 1000, 0);

    return {
      name: task.name,
      value: Math.round(totalSeconds),
      logs: task.logs
        .filter((log) => new Date(log.end) >= from && new Date(log.end) <= to)
        .map((log) => ({ ...log, duration: (new Date(log.end) - new Date(log.start)) / 1000 })),
    };
  }).filter((entry) => entry.value > 0);

  const activeColors = useCustom
    ? customColors
    : customThemes[themeName] || defaultThemes[themeName] || defaultThemes.dark;

  return (
    <div className=" bg-lightcream max-w-screen-xl mx-auto px-4 py-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <select
  className="w-full shadow bg-lightcream text-deepgreen p-2 rounded border border-grey"
  value={themeName}
  onChange={(e) => setThemeName(e.target.value)}
  disabled={useCustom}
>
  <optgroup label="Default Themes">
    {Object.keys(defaultThemes).map((theme) => (
      <option key={theme} value={theme}>
        {theme.charAt(0).toUpperCase() + theme.slice(1)} Theme
      </option>
    ))}
  </optgroup>

  {Object.keys(customThemes).length > 0 && (
    <optgroup label="Custom Themes">
      {Object.keys(customThemes).map((theme) => (
        <option key={theme} value={theme}>
          {theme}
        </option>
      ))}
    </optgroup>
  )}
</select>
        <label className="flex items-center gap-2 text-sm text-pastelgreen">
          <input
            type="checkbox"
            checked={useCustom}
            onChange={() => setUseCustom((prev) => !prev)}
          />
          Use Custom Colors
        </label>

        <button
          onClick={handleResetTheme}
          className="bg-red px-4 py-1 rounded text-grey"
        >
          Reset to Default
        </button>

        <button
          onClick={exportToPDF}
          className="bg-deepgreen px-4 py-1 rounded text-grey"
        >
          Export PDF
        </button>

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="bg-deepgreen text-olive p-2 rounded border border-gray-600"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="bg-deepgreen text-olive p-2 rounded border border-gray-600"
        />
      </div>

      {useCustom && (
        <div className="mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mb-4">
            {customColors.map((color, index) => (
              <input
                key={index}
                type="color"
                value={color}
                onChange={(e) => {
                  const updated = [...customColors];
                  updated[index] = e.target.value;
                  setCustomColors(updated);
                }}
                className="w-full h-10 rounded"
              />
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <input
              type="text"
              className="bg-deepgreen text-olive p-2 rounded border border-grey"
              placeholder="Theme name"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
            />
            <button
              onClick={handleSaveCustomTheme}
              className="bg-deepgreen px-4 py-1 rounded text-olive"
            >
              Save Theme
            </button>
          </div>
        </div>
      )}

      <div id="report-content" className="grid gap-6 lg:grid-cols-2">
        <div className="bg-olive p-4 rounded">
          <h3 className="text-deepgreen text-lg font-semibold mb-2">Bar Chart: Time per Task (Custom Range)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={filteredLogs}>
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip formatter={(val) => formatTime(Math.round(val))} />
              <Bar dataKey="value">
                {filteredLogs.map((_, i) => (
                  <Cell key={i} fill={activeColors[i % activeColors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-olive p-4 rounded">
          <h3 className="text-deepgreen text-lg font-semibold mb-2">Pie Chart: Task Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={filteredLogs} dataKey="value" nameKey="name" outerRadius={100}>
                {filteredLogs.map((_, i) => (
                  <Cell key={i} fill={activeColors[i % activeColors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => formatTime(Math.round(val))} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-olive p-4 rounded lg:col-span-2">
          <h3 className=" text-deepgreen text-lg font-semibold mb-2">Line Chart: Daily Time Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="date" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip formatter={(val) => formatTime(Math.round(val))} />
              {filteredLogs.map((task, i) => (
                <Line
                  key={task.name}
                  type="monotone"
                  data={task.logs.map((log) => ({
                    date: new Date(log.end).toLocaleDateString(),
                    value: log.duration,
                  }))}
                  dataKey="value"
                  name={task.name}
                  stroke={activeColors[i % activeColors.length]}
                  strokeWidth={2}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}



// import React, { useState, useEffect } from "react";
// import ThemeSelector from "./ThemeSelector";
// import DateFilterControls from "./DateFilterControls";
// import BarChartReport from "./BarChartReport";
// import PieChartReport from "./PieChartReport";
// import LineChartReport from "./LineChartReport";
// import { formatTime } from "./helpers";

// export default function Reports({ tasks }) {
//   const defaultThemes = {
//     dark: ["#3E8CFF", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"],
//     pastel: ["#A8DADC", "#FBC4AB", "#BDE0FE", "#FFDAC1", "#CDB4DB"],
//     neon: ["#39FF14", "#FF073A", "#00FFFF", "#F5FF00", "#FF61F6"],
//   };

//   const [themeName, setThemeName] = useState(localStorage.getItem("report_theme") || "dark");
//   const [customThemes, setCustomThemes] = useState(JSON.parse(localStorage.getItem("custom_theme_list")) || {});
//   const [customColors, setCustomColors] = useState(JSON.parse(localStorage.getItem("custom_report_colors")) || defaultThemes.dark);
//   const [useCustom, setUseCustom] = useState(localStorage.getItem("use_custom_theme") === "true");
//   const [customName, setCustomName] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // Update localStorage
//   useEffect(() => localStorage.setItem("report_theme", themeName), [themeName]);
//   useEffect(() => localStorage.setItem("custom_report_colors", JSON.stringify(customColors)), [customColors]);
//   useEffect(() => localStorage.setItem("use_custom_theme", useCustom), [useCustom]);
//   useEffect(() => localStorage.setItem("custom_theme_list", JSON.stringify(customThemes)), [customThemes]);

//   // Save and reset themes
//   const handleSaveCustomTheme = () => {
//     if (!customName.trim()) return;
//     setCustomThemes({ ...customThemes, [customName]: customColors });
//     setCustomName("");
//   };

//   const handleResetTheme = () => {
//     setUseCustom(false);
//     setThemeName("dark");
//     setCustomColors(defaultThemes.dark);
//   };

//   const now = new Date();
//   const from = startDate ? new Date(startDate) : new Date(now.setDate(now.getDate() - 7));
//   const to = endDate ? new Date(endDate) : new Date();

//   const filteredLogs = tasks.map(task => {
//     const totalSeconds = task.logs
//       .filter((log) => new Date(log.end) >= from && new Date(log.end) <= to)
//       .reduce((sum, log) => sum + (new Date(log.end) - new Date(log.start)) / 1000, 0);

//     return {
//       name: task.name,
//       value: Math.round(totalSeconds),
//       logs: task.logs
//         .filter((log) => new Date(log.end) >= from && new Date(log.end) <= to)
//         .map((log) => ({ ...log, duration: (new Date(log.end) - new Date(log.start)) / 1000 })),
//     };
//   }).filter(task => task.value > 0);

//   const activeColors = useCustom
//     ? customColors
//     : customThemes[themeName] || defaultThemes[themeName] || defaultThemes.dark;

//   return (
//     <div className="bg-lightcream max-w-screen-xl mx-auto px-4 py-6">
//       <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
//         <ThemeSelector
//           themeName={themeName}
//           setThemeName={setThemeName}
//           customThemes={customThemes}
//           useCustom={useCustom}
//           setUseCustom={setUseCustom}
//           customColors={customColors}
//           setCustomColors={setCustomColors}
//           customName={customName}
//           setCustomName={setCustomName}
//           handleSaveCustomTheme={handleSaveCustomTheme}
//           handleResetTheme={handleResetTheme}
//         />
//         <DateFilterControls
//           startDate={startDate}
//           endDate={endDate}
//           setStartDate={setStartDate}
//           setEndDate={setEndDate}
//         />
//       </div>

//       <div id="report-content" className="grid gap-6 lg:grid-cols-2">
//         <BarChartReport data={filteredLogs} colors={activeColors} />
//         <PieChartReport data={filteredLogs} colors={activeColors} />
//         <LineChartReport data={filteredLogs} colors={activeColors} />
//       </div>
//     </div>
//   );
// }