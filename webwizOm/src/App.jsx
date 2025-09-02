import { useEffect, useState } from 'react' 
import './App.css'

function App() {

  const [Val, setVal] = useState('')

  useEffect(() => {}, [Val])
  const Name = (e) => {
    setVal(e.target.value)
  };

  return (
    <>
      <div className='h-screen w-full justify-center items-center'>
        <div className="main rounded-2xl border-2 border-blue-500 h-1/6 w-1/3 ml-120 mt-60">
          <div className="innerElements justify-baseline m-2">
            <div className="name h-[60px] mx-auto flex">
              <div className="name h-[45px] w-[100px] ml-3 mt-3 rounded-xl bg-gradient-to-r from-blue-300 to-blue-900"></div>
              <div className="name h-[45px] w-[100px] ml-3 mt-3 rounded-xl bg-gradient-to-r from-blue-300 to-blue-900"></div>
              <div className="name h-[45px] w-[100px] ml-3 mt-3 rounded-xl bg-gradient-to-r from-blue-300 to-blue-900"></div>

            </div>
            
            <div className="Search flex align-bottom">
            <input type="text" className='border-none h-[40px] w-full p-3 rounded-xl focus:outline-0' placeholder="Search For a User..." onChange={Name}/>
            </div>
          </div>
        </div>
        <div className="searchRes h-[60px] w-[450px] border-0  ml-127 mt-3 shadow-xl rounded-xl">
          {Val}

        </div>
      </div>
    </>
  )
}

export default App
