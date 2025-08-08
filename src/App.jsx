
// import React, { useState, useEffect } from "react";
// import Navbar from "./components/navbar/Navbar";
// import Home from "./pages/homepage/Home";
// import About from "./pages/AboutPage/About";
// import Outcome from "./pages/Outcome/Outcome";
// import Signup from "./pages/Auth/Signup";
// import Login from "./pages/Auth/Login";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import Dashboard from "./pages/Dashboard/Dashboard";
// import Reports from "./pages/Report/Report";
// import Project from "./pages/Project/Project";
// import HomeIcon from "./icon/HomeIcon";
// import OutcomeIcon from "./icon/OutcomeIcon";
// import DashboardIcon from "./icon/Dashboard"
// import ReportIcon from "./icon/Report";
// import ProjectIcon from "./icon/ProjectIcon";
// import SignupIcon from "./icon/SignupIcon";
// import AboutIcon from "./icon/AboutIcon";

// function useLocalStorageState(key, defaultValue) {
//   const [state, setState] = useState(() => {
//     const stored = localStorage.getItem(key);
//     return stored ? JSON.parse(stored) : defaultValue;
//   });

//   useEffect(() => {
//     localStorage.setItem(key, JSON.stringify(state));
//   }, [key, state]);

//   return [state, setState];
// }

// export default function App() {
//   const [tasks, setTasks] = useLocalStorageState("tatt_tasks", []);
//   const [projects, setProjects] = useLocalStorageState("tatt_projects", []);

//   return (
    
//     <Router>
  
//   <div className="bg-[#1E1E2F] text-white min-h-screen flex">
//     <aside className="w-64 bg-[#2A2A3D] h-full min-h-screen p-6">
      
//       <h1 className="text-2xl font-bold mb-8">Tatt</h1>
//       <nav className="space-y-4 ">
//         <Link to="/" className="flex px-2 py-1 rounded hover:bg-gray-700"><HomeIcon />Home</Link>
//         <Link to="/about" className="flex px-2 py-1 rounded hover:bg-gray-700"><AboutIcon />About</Link>
//         <Link to="/outcome" className="flex px-2 py-1 rounded hover:bg-gray-700"><OutcomeIcon />Outcome</Link>
//         <Link to="/dashboard" className="flex px-2 py-1 rounded hover:bg-gray-700"><DashboardIcon />Dashboard</Link>
//         <Link to="/reports" className="flex px-2 py-1 rounded hover:bg-gray-700"><ReportIcon />Reports</Link>
//         <Link to="/projects" className="flex px-2 py-1 rounded hover:bg-gray-700"><ProjectIcon />Projects</Link>
//         <Link to="/signup" className=" flex px-2 py-1 rounded hover:bg-gray-700 "><SignupIcon />Signup/Login</Link>
//       </nav>
//     </aside>

//     <main className="flex-1 ">
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/dashboard" element={<Dashboard tasks={tasks} setTasks={setTasks} />} />
//         <Route path="/reports" element={<Reports tasks={tasks} />} />
//         <Route path="/projects" element={<Project projects={projects} setProjects={setProjects} />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/outcome" element={<Outcome />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/login" element={<Login />} />

//       </Routes>
//     </main>
//   </div>
// </Router>

//   );
// }



// import React, { useState, useEffect } from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Link
// } from "react-router-dom";
// import Navbar from "./components/navbar/Navbar";
// import Home from "./pages/homepage/Home";
// import About from "./pages/AboutPage/About";
// import Outcome from "./pages/Outcome/Outcome";
// import Signup from "./pages/Auth/Signup";
// import Login from "./pages/Auth/Login";
// import Dashboard from "./pages/Dashboard/Dashboard";
// import Reports from "./pages/Report/Report";
// import Project from "./pages/Project/Project";

// import HomeIcon from "./icon/HomeIcon";
// import OutcomeIcon from "./icon/OutcomeIcon";
// import DashboardIcon from "./icon/Dashboard";
// import ReportIcon from "./icon/Report";
// import ProjectIcon from "./icon/ProjectIcon";
// import SignupIcon from "./icon/SignupIcon";
// import AboutIcon from "./icon/AboutIcon";
// // import { Menu } from "lucide-react"; // You can use any menu icon
// import MenuIcon from "./icon/MenuIcon";

// function useLocalStorageState(key, defaultValue) {
//   const [state, setState] = useState(() => {
//     const stored = localStorage.getItem(key);
//     return stored ? JSON.parse(stored) : defaultValue;
//   });

//   useEffect(() => {
//     localStorage.setItem(key, JSON.stringify(state));
//   }, [key, state]);

//   return [state, setState];
// }

// export default function App() {
//   const [tasks, setTasks] = useLocalStorageState("tatt_tasks", []);
//   const [projects, setProjects] = useLocalStorageState("tatt_projects", []);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   return (
//     <Router>
//       <div className="bg-[#1E1E2F] text-white min-h-screen flex flex-col md:flex-row">
//         {/* Mobile Top Bar */}
//         <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#2A2A3D]">
//           <h1 className="text-xl font-bold">Tatt</h1>
//           <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
//             <Menu className="w-6 h-6 text-white" />
//           </button>
//         </div>

//         {/* Sidebar */}
//         <aside
//           className={`fixed md:static top-0 left-0 z-50 bg-[#2A2A3D] h-full p-6 w-64 transform ${
//             isSidebarOpen ? "translate-x-0" : "-translate-x-full"
//           } transition-transform duration-300 ease-in-out md:translate-x-0 md:block`}
//         >
//           <h1 className="text-2xl font-bold mb-8 hidden md:block">Tatt</h1>
//           <nav className="space-y-4">
//             <Link onClick={() => setIsSidebarOpen(false)} to="/" className="flex px-2 py-1 rounded hover:bg-gray-700"><HomeIcon />Home</Link>
//             <Link onClick={() => setIsSidebarOpen(false)} to="/about" className="flex px-2 py-1 rounded hover:bg-gray-700"><AboutIcon />About</Link>
//             <Link onClick={() => setIsSidebarOpen(false)} to="/outcome" className="flex px-2 py-1 rounded hover:bg-gray-700"><OutcomeIcon />Outcome</Link>
//             <Link onClick={() => setIsSidebarOpen(false)} to="/dashboard" className="flex px-2 py-1 rounded hover:bg-gray-700"><DashboardIcon />Dashboard</Link>
//             <Link onClick={() => setIsSidebarOpen(false)} to="/reports" className="flex px-2 py-1 rounded hover:bg-gray-700"><ReportIcon />Reports</Link>
//             <Link onClick={() => setIsSidebarOpen(false)} to="/projects" className="flex px-2 py-1 rounded hover:bg-gray-700"><ProjectIcon />Projects</Link>
//             <Link onClick={() => setIsSidebarOpen(false)} to="/signup" className="flex px-2 py-1 rounded hover:bg-gray-700"><SignupIcon />Signup/Login</Link>
//           </nav>
//         </aside>

//         {/* Main Content */}
//         <main className="flex-1 p-4">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/dashboard" element={<Dashboard tasks={tasks} setTasks={setTasks} />} />
//             <Route path="/reports" element={<Reports tasks={tasks} />} />
//             <Route path="/projects" element={<Project projects={projects} setProjects={setProjects} />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/outcome" element={<Outcome />} />
//             <Route path="/signup" element={<Signup />} />
//             <Route path="/login" element={<Login />} />
//           </Routes>
//         </main>
//       </div>
//     </Router>
//   );
// }


import React, { useState, useEffect } from "react";
import Home from "./pages/homepage/Home";
import About from "./pages/AboutPage/About";
import Outcome from "./pages/Outcome/Outcome";
import Signup from "./pages/Auth/Signup";
import Login from "./pages/Auth/Login";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import Reports from "./pages/Report/Report";
import Project from "./pages/Project/Project";
import HomeIcon from "./icon/HomeIcon";
import OutcomeIcon from "./icon/OutcomeIcon";
import DashboardIcon from "./icon/Dashboard";
import ReportIcon from "./icon/Report";
import ProjectIcon from "./icon/ProjectIcon";
import SignupIcon from "./icon/SignupIcon";
import AboutIcon from "./icon/AboutIcon";
import MenuIcon from "./icon/MenuIcon";

function useLocalStorageState(key, defaultValue) {
  const [state, setState] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
}

export default function App() {
  const [tasks, setTasks] = useLocalStorageState("tatt_tasks", []);
  const [projects, setProjects] = useLocalStorageState("tatt_projects", []);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="bg-deepgreen text-grey min-h-screen flex flex-col md:flex-row">
        {/* Mobile Top Bar */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-lightcream">
          <h1 className="text-5xl text-pastelgreen font-bold">Tatt</h1>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <MenuIcon className="w-6 h-6 text-grey" />
          </button>
        </div>

        {/* Sidebar */}
        <aside
          className={`fixed md:static top-0 left-0 z-50 ] h-full p-6 w-64 transform ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 ease-in-out md:translate-x-0 md:block bg-deepgreen`}
        >
          <h1 className="text-4xl text-pastelgreen font-bold mb-8 hidden md:block">Tatt</h1>
          <nav className="space-y-4">
            <Link onClick={() => setIsSidebarOpen(false)} to="/" className="flex px-2 py-1 rounded hover:bg-gray-700"><HomeIcon />Home</Link>
            <Link onClick={() => setIsSidebarOpen(false)} to="/about" className="flex px-2 py-1 rounded hover:bg-gray-700"><AboutIcon />About</Link>
            <Link onClick={() => setIsSidebarOpen(false)} to="/outcome" className="flex px-2 py-1 rounded hover:bg-gray-700"><OutcomeIcon />Outcome</Link>
            <Link onClick={() => setIsSidebarOpen(false)} to="/dashboard" className="flex px-2 py-1 rounded hover:bg-gray-700"><DashboardIcon />Dashboard</Link>
            <Link onClick={() => setIsSidebarOpen(false)} to="/reports" className="flex px-2 py-1 rounded hover:bg-gray-700"><ReportIcon />Reports</Link>
            <Link onClick={() => setIsSidebarOpen(false)} to="/projects" className="flex px-2 py-1 rounded hover:bg-gray-700"><ProjectIcon />Projects</Link>
            <Link onClick={() => setIsSidebarOpen(false)} to="/signup" className=" flex px-2 py-1 rounded hover:bg-gray-700 "><SignupIcon />Signup/Login</Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard tasks={tasks} setTasks={setTasks} />} />
            <Route path="/reports" element={<Reports tasks={tasks} />} />
            <Route path="/projects" element={<Project projects={projects} setProjects={setProjects} />} />
            <Route path="/about" element={<About />} />
            <Route path="/outcome" element={<Outcome />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
