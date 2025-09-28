import React, { useState } from "react";

// A very simple calendar using native input[type="date"]
export function Calendar({ value, onChange }) {
  const [selectedDate, setSelectedDate] = useState(value || "");

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    if (onChange) onChange(e.target.value);
  };

  return (
    <div className="flex flex-col items-start space-y-2">
      <label className="text-sm font-medium text-gray-300">Pick a date</label>
      <input
        type="date"
        value={selectedDate}
        onChange={handleDateChange}
        className="bg-gray-800 text-white rounded px-3 py-2 border border-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
      />
    </div>
  );
}
