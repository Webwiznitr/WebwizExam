import React, { useState, useEffect } from "react";

export default function UserSelect() {
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if(search == "") { 
      setUsers([]);
      return;
    }

    fetch("https://dummyjson.com/users/search?q=" + search)
      .then(res => res.json())
      .then(data => setUsers(data.users || []))
      .catch(err => console.log("something went wrong"));
  }, [search]);

  function addUser(user) {
    var exist = selectedUsers.find(u => u.id == user.id);
    if(!exist){
      setSelectedUsers([...selectedUsers,user])
      setSearch("")
    }
  }

  function removeUser(id){
   
  }

  return (
    <div className="max-w-sm mx-auto p-4">
      <div className="flex flex-wrap items-center gap-2 border p-2 rounded">
        {selectedUsers.map(user => (
          <div key={user.id} className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            <span>{user.firstName} {user.lastName}</span>
            <button onClick={()=>removeUser(user.id)} className="bg-blue-500 text-white px-1 rounded-full hover:bg-blue-600">x</button>
          </div>
        ))}

        <input 
          type="text" 
          placeholder="Search users..." 
          value={search} 
          onChange={(e)=>setSearch(e.target.value)} 
          className="flex-1 outline-none p-1"
        />
      </div>

      <div className="border mt-2 rounded max-h-40 overflow-y-auto">
        {users.length > 0 ? (
          users.map(user => (
            <div key={user.id} onClick={()=>addUser(user)} className="p-2 hover:bg-gray-100 cursor-pointer">
              {user.firstName} {user.lastName}
            </div>
          ))
        ) : (
          <p className="p-2 text-gray-500">No users found</p>
        )}
      </div>
    </div>
  )
}






/*
git remote -v
origin  https://github.com/your-username/repo-name.git (fetch)
origin  https://github.com/your-username/repo-name.git (push)
git remote add fork https://github.com/your-username/repo-n

git push fork main

git remote set-url origin https://github.co/sanskarKothari/WebwizExam.git


visual studio code .



PS C:\Users\samadhan shende\WebwizExam\sanskarKothari> git config --global user.name "sanskarKothari"
>> git config --global user.email "124ee0045@nitrkl.ac.in"

*/