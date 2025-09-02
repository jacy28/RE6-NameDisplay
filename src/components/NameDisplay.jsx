import { useState } from "react";

const NameDisplay = () => {
  const [name, setName] = useState("");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <input
        type="text"
        placeholder="Type your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border border-gray-400 rounded px-4 py-2 mb-4 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <p className="text-xl font-semibold text-gray-700">
        {name ? `Hello, ${name}!` : "Your name will appear here"}
      </p>
    </div>
  );
};

export default NameDisplay;
