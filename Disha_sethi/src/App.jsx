import React, { useState, useEffect } from 'react'

const Card = ({ id, firstName, lastName, age }) => {
  return (
    <div key={id} className="p-4 bg-green-500 rounded shadow">
      <div>
        NAME : {firstName} {lastName}
        <br />
        age : {age}
      </div>
    </div>
  )
}

const App = () => {
  const [value, setValue] = useState('')
  const [info, setInfo] = useState([])

  useEffect(() => {
    if (value === '') {
      setInfo([])
      return
    }
    fetch(`https://dummyjson.com/users/search?q=${value}`)
      .then((res) => res.json())
      .then((result) => setInfo(result.users || []))
      .catch((err) => console.log(err))
  }, [value])

  function inputName(e) {
    setValue(e.target.value)
  }

  return (
    <div className="h-screen flex-col gap-y-8 bg-amber-100 flex justify-center items-center">
      <div className="relative box h-32 w-[723px] shadow-black shadow-2xl bg-white rounded-lg flex justify-center items-center border-2 border-solid border-blue-700">
        <input
          value={value}
          type="text"
          className="p-2.5 text-2xl absolute bottom-1 h-14  rounded-lg w-full"
          placeholder="search for a user...."
          onChange={inputName}
        />
      </div>

      <div className="shadow-lg h-80 gap-y-3 overflow-auto flex-col shadow-[#1411117e] bg-white rounded-lg w-[600px] flex justify-center items-center">
        {info.length > 0 ? (
          info.map((pdt) => (
            <Card
              key={pdt.id}
              id={pdt.id}
              firstName={pdt.firstName}
              lastName={pdt.lastName}
              age={pdt.age}
            />
          ))
        ) : (
          <p>{value ? 'No user found' : 'Type to search users'}</p>
        )}
      </div>
    </div>
  )
}

export default App
