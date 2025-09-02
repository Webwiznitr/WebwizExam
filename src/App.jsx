import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState("")
  const [selected, setSelected] = useState([])
  const [user, setUsers] = useState([])
  const [person, setPerson] = useState([])
  useEffect(() => {
    fetch(`https://dummyjson.com/users/search?q=${count}`).then(res => res.json()).then((data) => {
      setUsers(data.users);
    });

  }, [count,]);


  return (
    <>
      <div className='border-2 border-blue-700 rounded-lg p-4 flex justify-center items-center'>
        <div>{selected.map(user => <div key={user.id}>{user.firstName + " " + user.maidenName + " " + user.lastName}</div>)}</div>
        <div className=''><input type="text" placeholder='Search For a User...' value={count} onChange={e => setCount(e.target.value)}/></div>
      </div>
      <div>{user.map(user => <div onClick={() => setSelected([...selected, user])} key={user.id}>{user.firstName + " " + user.maidenName + " " + user.lastName}</div>)}</div>
    </>
  )
}

export default App
