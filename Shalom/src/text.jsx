import { useState, useEffect } from "react";
import axios from "axios";


function NamesList() {
  const [names, setNames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users/search?q=${searchQuery}")
      .then((res) => setNames(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center text-gray-500 mt-10">Loading names...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">Error: {error}</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 border border-gray-200 rounded-lg shadow-lg h-[500px] overflow-y-scroll">
      <h2 className="text-2xl font-bold mb-4 text-center">Names</h2>

      <div className="space-y-4">
        
          <input type="text" placeholder="Search" className="p-4 w-full bg-white rounded-lg shadow" />


        {/* <div className="space-y-4">
        {names.map((user) => (
          <div
            key={user.id}
            className="p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-200"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{user.firstName} {user.lastName}</h3>
          </div>
        ))}
      </div> */}
    </div>
  
          <div className="p-4 bg-white rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Name</h3>
          </div>
          
      </div>
  );
}

export default NamesList;
