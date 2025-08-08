
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-lightcream text-grey px-4 sm:px-6 py-12">
      <section className="text-center max-w-3xl mx-auto mb-12 md:mb-16 px-2">

        <h1 className="text-4xl text-deepgreen md:text-5xl font-bold mb-4">
          Track Time. Accessible Anywhere. Tackle Tasks. <span className="text-pastelgreen">Tatt</span>.
        </h1>
        <p className=" text-olive text-lg mb-6">
          A powerful task and time tracking app designed for productivity on the go.
        </p>
        <Link to="/dashboard">
          <button className="bg-deepgreen text-grey px-6 py-3 text-base sm:text-lg w-full sm:w-auto
 rounded hover:bg-gray  cursor-pointer transition-all">
            Launch Dashboard
          </button>
        </Link>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center mb-20">
        {[
          {
            icon: "⏱",
            title: "Track Time",
            desc: "Start and stop tasks with a single click, and view time logs instantly."
          },
          {
            icon: "📅",
            title: "Set Reminders",
            desc: "Get notified right before it's time. Never miss a deadline again."
          },
          {
            icon: "📈",
            title: "View Reports",
            desc: "See how your time is spent with detailed weekly summaries."
          },
          {
            icon: "📲",
            title: "Access Anywhere",
            desc: "Your tasks and logs are always available – on any device."
          }
        ].map(({ icon, title, desc }) => (
          <div
            key={title}
            className="bg-olive border border-grey p-6 rounded-lg transition transform hover:scale-95 hover:-translate-y-1 duration-300 ease-in-out"
          >
            <div className="text-3xl mb-2 ">{icon}</div>
            <h3 className="text-xl  text-deepgreen font-semibold mb-1">{title}</h3>
            <p className="text-grey text-sm">{desc}</p>
          </div>
        ))}
      </section>

      <section className="text-center mt-12">
        <h2 className="text-2xl text-deepgreen font-bold mb-2">Ready to take control of your time?</h2>
      
        <p className="text-olive text-sm leading-relaxed">
          Start tracking tasks today with Tatt.
        </p>
        <Link to="/signup">
  <button className="bg-deepgreen px-6 py-3 w-full sm:w-auto text-base sm:text-lg rounded hover:bg- transition-all">
            Sign Up Free
          </button>
        </Link>
      </section>
    </div>
  );
}

