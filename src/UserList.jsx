import React, { useState, useEffect } from "react";

// Spinner component
const Spinner = () => (
  <div className="flex justify-center items-center mt-10">
    <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Spinner />;

  return (
    <div className="max-w-xl mx-auto mt-10 p-4">
      <h2 className="text-3xl font-bold text-center text-purple-600 mb-6">
        User Names
      </h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search users..."
        className="w-full p-3 mb-6 rounded-lg border-2 border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <ul className="space-y-4">
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <li
              key={user.id}
              className="bg-gradient-to-r from-pink-400 to-yellow-400 text-white p-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-500 ease-in-out opacity-0 animate-fade-in"
            >
              {user.name}
            </li>
          ))
        ) : (
          <li className="text-center text-gray-700 p-4 bg-gray-100 rounded-lg transition-all duration-500 ease-in-out opacity-0 animate-fade-in">
            No users found
          </li>
        )}
      </ul>

      {/* Custom animation keyframes */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(-10px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s forwards;
          }
        `}
      </style>
    </div>
  );
};

export default UserList;
