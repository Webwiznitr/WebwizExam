import { useEffect, useState } from "react";
import "./App.css";


function App() {
  const [data, setData] = useState([]);
  // const [user, setUser] = useState("");

  function searchUser(){
    console.log("Error");
  }
  useEffect(() => {
    fetch("https://dummyjson.com/users/search?q=")
      .then((result) => result.json())
      .then((e) => setData(e));
  });

  return (
    <>
      <div className="flex flex-col items-center">
        <div className="border rounded-2xl p-4 m-4 border-blue-500">
          {/* <div className="border rounded-2xl p-4 m-4 w-fit">Sophia Brown</div> */}
          <div className="flex items-center w-full">
            <div>
              <input
                type="text"
                // onChange={searchUser}
                className="w-full border-transparent p-3 rounded-2xl"
                placeholder="Search for a user...."
              />
            </div>
            <div>
              <button onClick={searchUser} className="border rounded-2xl p-4 m-4 bg-blue-500 text-white">
                Search
              </button>
            </div>
          </div>
        </div>
        <div className="">
          {data.users &&
            data.users.map((index) => (
              <div key={index.id} className="border rounded-2xl p-4 m-4 w-fit">
                {index.firstName}
                {index.lastName}
              </div>
            ))}
        </div>
      </div>
    </>
  );
}

export default App;
