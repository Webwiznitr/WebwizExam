import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/users/search`);
        if (!response.ok) throw new Error("error");
        const result = await response.json();
        console.log(result);
        setUsers(result.users);
      } catch (error) {}
    };

    fetchData();
  }, []);

  const handleChange = (id) => {
    const user = users[id-1]
    console.log(user)
    setSelectedUsers((prev) => ([...prev,`${user.firstName} ${user.lastName}`]))
  }

  return (
    <>
    <div className="flex h-screen justify-center items-center">
      <div>
        <div>
          {selectedUsers && selectedUsers.map(
            (user,index)=>{
              console.log(user)
              return(
              <li key={index}>{user}
              
              </li>
            )
        })}
        </div>
        <select
          value="Search for name"
          onChange={(e) => {handleChange(e.target.value)}}
        >
          {users &&
            users.map((user) => {
              return (
                <option key={user.id} value={user.id} >
                  {user.firstName} {user.lastName}
                </option>
              );
            })}
        </select>
      </div>
    </div>
    </>
  );
}

export default App;
