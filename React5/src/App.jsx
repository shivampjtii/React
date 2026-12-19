import React from 'react'
import Login from './components/Login'
import Register from './components/Register'
import { useState } from 'react'
import Card from './components/Card'

const App = () => {
  const [flag, setFlag] = useState(false);
  const [userData, setUserData] = useState([]);
  return (
    <div className='h-screen bg-black text-white'>
      < Register setFlag={setFlag} setUserData={setUserData} />
      <div className='flex flex-wrap gap-3'>
        {userData.map((e) => {
        return <Card userData={e} />
      })}
      </div>
      
    </div>
  )
}

export default App