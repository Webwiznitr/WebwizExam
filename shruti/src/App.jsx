import { useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import"./App.css"

function NamesList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`https://dummyjson.com/users/search?q=${searchQuery}`);
        setPosts(response.data.users);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    let isMounted = true; 

    fetchData();

    return () => { 
      isMounted = false; 
    };
  }, [searchQuery]);

  if (loading) return <p className="text-center text-gray-500 mt-10">Loading data...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">Error: {error}</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 border border-blue-400 rounded-lg shadow-lg h-[400px] overflow-y-scroll justify-center items-center">
      <h2 className="text-2xl font-bold mb-4 text-center">Names</h2>
       <input
        type="text"
        placeholder="Search For a User..."
        className="w-full pl-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="space-y-4">
        {posts.map((user) => (
          <div
            key={user.id}
            className="p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-200"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{user.firstName} {user.lastName}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NamesList;



