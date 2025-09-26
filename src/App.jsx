import React from "react";
import UserList from "./UserList"; // Make sure UserList.jsx is in the same folder
import "./index.css"; // Tailwind CSS

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-100 to-pink-100">
      <header className="text-center py-8">
        <h1 className="text-4xl font-extrabold text-purple-700 mb-4">
          React User List
        </h1>
        <p className="text-lg text-gray-700">
          Fetching users from API with search and animations
        </p>
      </header>

      <main>
        <UserList />
      </main>
    </div>
  );
}

export default App;
