import React from "react";
import { Link } from "react-router-dom";

export default function Outcome() {
  return (
    <div className="min-h-screen bg-lightcream text-grey px-4 sm:px-6 py-12">

      
      <section className="text-center max-w-3xl mx-auto mb-12 px-2">

        
        <h1 className="text-3xl text-deepgreen sm:text-4xl md:text-5xl font-bold mb-4">

            Expected Outcomes with <span className="text-pastelgreen">Tatt</span></h1>
        <p className="text-deepgreen text-lg mb-6">
          Using Tatt isn't just about tracking time — it's about transforming the way you manage work and life. Here’s what you’ll gain:
        </p>
      </section>

      <section className="grid grid-cols-1 cursor-pointer sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12 px-2">

        {[
          {
            title: "Boosted Productivity",
            desc: "Track tasks in real time and stay focused with built-in reminders and reports."
          },
          {
            title: "Better Time Management",
            desc: "Gain insights into how you spend your time and learn to optimize it wisely."
          },
          {
            title: "Deadline Confidence",
            desc: "Stay ahead of your deadlines with effective reminders and task prioritization."
          },
          {
            title: "Progress Visibility",
            desc: "Monitor weekly progress and measure accomplishments in clear visual reports."
          },
          {
            title: "Cross-Platform Freedom",
            desc: "Access your tasks and time logs across all your devices seamlessly."
          },
          {
            title: "Simplified Workflow",
            desc: "Keep everything organized in one place — from tasks to project timelines."
          },
        ].map(({ title, desc }) => (
          <div key={title} className="bg-olive border border-grey p-6 rounded-lg transition transform hover:scale-95 hover:-translate-y-1 duration-300 ease-in-out ">
            <h3 className="text-deepgreen text-xl font-semibold  mb-2">{title}</h3>
            <p className="text-grey text-sm  leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>

      <section className="text-center">
        <h2 className=" text-deepgreen text-2xl font-bold mb-2">Turn your time into results</h2>
        <p className="text-olive tex t-sm leading-relaxed">Start your Tatt journey today.</p>
        <Link to="/signup">
        
          <button className="bg-deepgreen px-6 py-3 w-full sm:w-auto rounded hover:bg-olive transition-all">

            Join Free
          </button>
        </Link>
      </section>
    </div>
  );
}
