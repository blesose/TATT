
// import React, { useState } from "react";
// import { auth } from "../../firebase";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { Link, useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       await signInWithEmailAndPassword(auth, email, password);
//       navigate("/dashboard");
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-lightcream px-4 sm:px-6 text-deepgreen">
//       <div className="bg-pastelgreen text-deepgreen w-full max-w-md p-6 sm:p-8 rounded-lg shadow-md">
//         <h2 className="text-deepgreen text-2xl sm:text-3xl font-bold mb-4 text-center">
//           Welcome Back
//         </h2>

//         {error && <p className="text-red-500 mb-4 text-sm text-center">{error}</p>}

//         <form onSubmit={handleLogin} className="space-y-4">
//             <label className="text-deepgreen font-semibold">Email</label>
//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full p-3 rounded text-deepgreen border border-grey focus:outline-none focus:ring-2 focus:ring-deepgreen"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//           <label  className="text-deepgreen font-semibold">Password</label>
//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full p-3 rounded bg-olive text-deepgreen border border-grey focus:outline-none focus:ring-2 focus:ring-deepgreen"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//           <button
//             type="submit"
//             className="w-full bg-deepgreen hover:bg-orange transition-all duration-300 px-4 py-2 rounded text-grey font-semibold"
//           >
//             Log In
//           </button>
//         </form>

//         <p className="text-deepgreen mt-4 text-sm text-center">
//           Don’t have an account?{" "}
//           <Link to="/signup" className="text-yellow hover:underline font-medium">
//             Sign Up
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }


// import React, { useState } from "react";
// import { supabase } from "../../supabase";
// import { Link, useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     const { error } = await supabase.auth.signInWithPassword({
//       email,
//       password
//     });

//     if (error) {
//       setError(error.message);
//     } else {
//       navigate("/dashboard");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-lightcream px-4 sm:px-6 text-deepgreen">
//       <div className="bg-pastelgreen text-deepgreen w-full max-w-md p-6 sm:p-8 rounded-lg shadow-md">
//         <h2 className="text-deepgreen text-2xl sm:text-3xl font-bold mb-4 text-center">
//           Welcome Back
//         </h2>

//         {error && <p className="text-red-500 mb-4 text-sm text-center">{error}</p>}

//         <form onSubmit={handleLogin} className="space-y-4">
//           <label className="text-deepgreen font-semibold">Email</label>
//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full p-3 rounded text-deepgreen border border-grey focus:outline-none focus:ring-2 focus:ring-deepgreen"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//           <label className="text-deepgreen font-semibold">Password</label>
//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full p-3 rounded bg-olive text-deepgreen border border-grey focus:outline-none focus:ring-2 focus:ring-deepgreen"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//           <button
//             type="submit"
//             className="w-full bg-deepgreen hover:bg-orange transition-all duration-300 px-4 py-2 rounded text-grey font-semibold"
//           >
//             Log In
//           </button>
//         </form>

//         <p className="text-deepgreen mt-4 text-sm text-center">
//           Don’t have an account?{" "}
//           <Link to="/signup" className="text-yellow hover:underline font-medium">
//             Sign Up
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }
   

import React, { useState } from "react";
import { supabase } from "../../supabase";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    console.log("Login response:", data);
    if (error) {
      console.error("Login error:", error.message);
      setError(error.message);
    } else {
      // Check the current user data
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        console.error("Fetch user error:", userError.message);
        setError("Login succeeded, but failed to fetch user.");
      } else {
        console.log("Logged in user:", user);
        setSuccess(`Welcome back, ${user.user_metadata?.name || "user"}!`);
        // Optional delay to show success message before navigation
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-lightcream px-4 sm:px-6 text-deepgreen">
      <div className="bg-pastelgreen text-deepgreen w-full max-w-md p-6 sm:p-8 rounded-lg shadow-md">
        <h2 className="text-deepgreen text-2xl sm:text-3xl font-bold mb-4 text-center">
          Welcome Back
        </h2>

        {error && <p className="text-red-500 mb-4 text-sm text-center">{error}</p>}
        {success && <p className="text-green-600 mb-4 text-sm text-center">{success}</p>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-deepgreen font-semibold">Email</label>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded text-deepgreen border border-grey focus:outline-none focus:ring-2 focus:ring-deepgreen"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-deepgreen font-semibold">Password</label>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 rounded bg-olive text-deepgreen border border-grey focus:outline-none focus:ring-2 focus:ring-deepgreen"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-deepgreen hover:bg-orange transition-all duration-300 px-4 py-2 rounded text-grey font-semibold"
          >
            Log In
          </button>
        </form>

        <p className="text-deepgreen mt-4 text-sm text-center">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-yellow hover:underline font-medium">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
