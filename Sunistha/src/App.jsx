import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [suggestedUsers, setSuggestedUsers] = useState([]);
  const [search,setSearch] = useState('');
  const [selectedUsers, setSelectedUsers] = useState([])

  useEffect(()=>{

    if(search.trim()=='') {
      setSuggestedUsers(null)
      return;
    }

    const fetchData = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/users/search?q=${search}`);
        if (!response.ok) throw new Error("error");
        const result = await response.json();
        console.log(result);
        setSuggestedUsers(result.users);
      } catch (error) {
        console.log(error)
      }
    };

    fetchData();
  },[search])

  const addUser = (id) => {
    const numberid = Number(id);
    const foundUser = suggestedUsers.find(user => user.id===numberid)
    if(foundUser && !selectedUsers.some(user=> user.id===numberid))
      setSelectedUsers([...selectedUsers,foundUser])
  }

  return (
    <>
    <div className="flex h-screen justify-center items-center bg-cyan-50">
      <div className="max-w-lg bg-white p-8 rounded-2xl border-blue-800 border-2">
        <div className="flex gap-4 flex-wrap flex-col">
          <div className="flex flex-wrap max-w-sm md:max-w-md gap-4">
            {selectedUsers.length>0 && selectedUsers.map(
            (user,index)=>{
              console.log("uswr yha hai",user)
              return(
              <li 
              className="bg-gradient-to-r from-blue-600 to-violet-900 text-white list-none p-2 rounded-md flex justify-between gap-2" key={index}>{user.firstName} {user.lastName} 
              <button
                onClick={()=>{
                  setSelectedUsers(selectedUsers.filter(usr=> usr.id!==user.id))
                }}
              >x</button>
              </li>
            )
        })}
          </div>
          

        <input
         type="text"
         placeholder="Search here.."
         onChange={(e) => setSearch(e.target.value)}
         value={search}
         />

         {console.log("suggested users",suggestedUsers)}

          <div>
            {suggestedUsers?.length>0?(
              <select name="" id=""  onChange={(e)=>addUser(e.target.value)}>
                {suggestedUsers.map((user) =>
                <option 
                  key={user.id} 
                  value={user.id}  
                >
                  {user.firstName} {user.lastName}
                </option>              
            )}
              </select> 
            ):(search?(
              <div className="text-gray-700">No Users Found.</div>
            ):(<p  className="text-gray-700">Type something to find users.</p>))
            }
          </div>
        
         </div>
    </div>
    </div>
    </>
  );
}

export default App;
