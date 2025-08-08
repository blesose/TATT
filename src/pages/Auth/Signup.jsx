

// import React, { useState } from "react";
// import { auth } from "../../firebase";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { Link, useNavigate } from "react-router-dom";

// export default function Signup() {
//   const [name, setName] = useState(""); 
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       await createUserWithEmailAndPassword(auth, email, password);
//       navigate("/dashboard");
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-lightcream px-4 sm:px-6 text-grey">
//       <div className="bg-pastelgreen text-deepgreen p-6 sm:p-8 rounded-lg w-full max-w-md shadow-md">
//         <h2 className="text-deepgreen text-2xl sm:text-3xl font-bold mb-4 text-center">
//           Create an Account
//         </h2>

//         {error && <p className="text-red-500 mb-4 text-sm text-center">{error}</p>}

//         <form onSubmit={handleSignup} className="space-y-4">
//             <label className="text-deepgreen font-semibold">Name</label>
//           <input
//             type="text"
//             placeholder="Faith Johnson"
//             className="w-full p-3 rounded text-deepgreen border border-grey focus:outline-none focus:ring-2 focus:ring-deepgreen"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//           />
//           <label className="text-deepgreen font-semibold">Email</label>
//           <input
//             type="email"
//             placeholder="faithjohnson@gmail.com"
//             className="w-full p-3 rounded bg-olive text-grey border border-gray-600 focus:outline-none focus:ring-2 focus:ring-deepgreen"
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
//             Sign Up
//           </button>
//         </form>

//         <p className="text-deepgreen mt-4 text-sm text-center">
//           Already have an account?{" "}
//           <Link to="/login" className="text-yellow hover:underline font-medium">
//             Log In
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import { supabase } from "../../supabase";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name }, // stores name in user metadata
      },
    });

    if (error) {
      setError(error.message);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-lightcream px-4 sm:px-6 text-grey">
      <div className="bg-pastelgreen text-deepgreen p-6 sm:p-8 rounded-lg w-full max-w-md shadow-md">
        <h2 className="text-deepgreen text-2xl sm:text-3xl font-bold mb-4 text-center">
          Create an Account
        </h2>

        {error && <p className="text-red-500 mb-4 text-sm text-center">{error}</p>}

        <form onSubmit={handleSignup} className="space-y-4">
          <label className="text-deepgreen font-semibold">Name</label>
          <input
            type="text"
            placeholder="Faith Johnson"
            className="w-full p-3 rounded text-deepgreen border border-grey focus:ring-2 focus:ring-deepgreen"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label className="text-deepgreen font-semibold">Email</label>
          <input
            type="email"
            placeholder="faithjohnson@gmail.com"
            className="w-full p-3 rounded bg-olive text-grey border border-grey focus:ring-2 focus:ring-deepgreen"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="text-deepgreen font-semibold">Password</label>
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded bg-olive text-deepgreen border border-grey focus:ring-2 focus:ring-deepgreen"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-deepgreen hover:bg-orange transition-all duration-300 px-4 py-2 rounded text-grey font-semibold"
          >
            Sign Up
          </button>
        </form>

        <p className="text-deepgreen mt-4 text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-yellow hover:underline font-medium">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
