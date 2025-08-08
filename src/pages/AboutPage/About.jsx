import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-lightcream text-grey px-4 sm:px-6 py-12">

      {/* Intro Section */}
      <section className="max-w-4xl mx-auto text-center mb-12 px-2">

        <h1 className="text-4xl text-deepgreen font-bold mb-4">About Tatt</h1>
        <p className="text-olive text-sm leading-relaxed">

          Tatt is your all-in-one task and time tracking solution. <br />Built for freelancers,
          teams, and individuals who want to stay focused, productive, and in control
          of their day.
        </p>
      </section>

      {/* Features Section */}
      <section className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 px-2 text-center">

        {[
          {
            icon: "⏱",
            title: "Time Tracking",
            desc: "Track how long you spend on tasks with precise logs and live timers."
          },
          {
            icon: "🔔",
            title: "Smart Reminders",
            desc: "Never miss a beat. Tatt reminds you of what matters, right when it matters."
          },
          {
            icon: "📊",
            title: "Detailed Reports",
            desc: "Visualize your productivity through charts, stats, and downloadable PDFs."
          },
          {
            icon: "📱",
            title: "Cross-Platform",
            desc: "Access Tatt from anywhere — desktop, tablet, or mobile."
          }
        ].map(({ icon, title, desc }) => (
          <div key={title} className="bg-olive border border-gray-700 p-6 rounded-lg transition transform hover:scale-95 hover:-translate-y-1 duration-300 ease-in-out ">
            <div className="text-3xl mb-3">{icon}</div>
            <h3 className="text-xl font-semibold mb-1">{title}</h3>
            <p className="text-grey text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>

      {/* Mission Section */}
      <section className="max-w-3xl mx-auto text-center mb-16 px-2">

        <h2 className="text-2xl text-deepgreen font-bold mb-4">Our Mission</h2>
        <p className="text-olive text-sm leading-relaxed">

          We believe that everyone deserves to own their time. Tatt empowers you to do more,
          stress less, and achieve balance with a beautiful, intuitive interface.
        </p>
      </section>

      {/* Team Section */}
      <section className="max-w-4xl mx-auto text-center mb-20">
        <h2 className=" text-deepgreen text-2xl font-bold mb-6">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 px-2">

          {[
            { name: "Blessing Oga", role: "Founder & Frontend Developer" },
            { name: "You", role: "Future Collaborator" }
          ].map(({ name, role }) => (
            <div key={name} className="bg-orange border border-grey p-6 rounded-lg transition transform hover:scale-95 hover:-translate-y-1 duration-300 ease-in-out ">
              <div className="text-4xl mb-2">👤</div>
              <h3 className="text-xl text-deepgreen font-semibold mb-1">{name}</h3>
             <p className="text-grey text-sm leading-relaxed">{role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center">
        <h2 className="text-deepgreen text-2xl font-bold mb-2">Join Tatt Today</h2>
        <p className="text-olive text-sm leading-relaxed">

          Take control of your time and tasks with the tool that’s built for you.
        </p>
        <Link to="/signup">
          <button className="bg-deepgreen text-grey px-6 py-3 w-full sm:w-auto rounded hover:bg-blue-600 transition-all">
            Get Started Free
          </button>
        </Link>
      </section>
    </div>
  );
}
