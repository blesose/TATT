import React from "react";

export default function SummaryCard({ iconColor, value, label, path }) {
  return (
    <div className="bg-[#1E1E2F] border border-gray-700 rounded p-4 flex flex-col items-center">
      <svg className={`w-6 h-6 mb-2 ${iconColor}`} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d={path} />
      </svg>
      <p className="text-white text-xl font-bold">{value}</p>
      <p className="text-gray-400 text-sm text-center">{label}</p>
    </div>
  );
}
