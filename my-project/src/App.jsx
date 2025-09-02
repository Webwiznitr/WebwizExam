import { useEffect, useState } from 'react'
import './App.css'

function App() {

  return (
    <>
     <div className='main flex justify-center bg-slate-10 h-max flex-col items-center'>
      <div className='search-box-container w-150 h-30 bg-grey-50 justify-center m-60 mb-6 border-2 border-sky-400 rounded-xl shadow-2xs  '>
        <div className='recent-search-box flex'>
          <div className='recent-search h-10 w-35 bg-violet-500 justify-around items-start m-4 border-4 rounded-xl border-amber-50'></div>
        </div>
        <div className='search-box bg-stone-50  h-6 flex items-start ml-5 '>
          <input type="search" className='w-140'placeholder='Search For A User.....' name="" id="" />
        </div>
      </div>
      <div className='search-result bg-stone-50 border-gray-400 w-140 h-14 border-2  rounded-2xl '>
          <div className='text-slate-500 text-center'>
            <h3>NO users found.</h3>
          </div>
      </div>
     </div>
    </>
  )
}

export default App
