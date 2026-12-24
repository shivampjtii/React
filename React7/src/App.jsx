import React from 'react'
import NavBar from './components/NavBar'
import UserCard from './components/UserCard'
import Form from './components/Form'
import { useState } from 'react'

const App = () => {

  const [toggle, setToggle] = useState(false);
  const [card, setCard] = useState([])

  return (
    <div className='flex flex-col gap-3 h-screen bg-black text-white p-3'>
      <NavBar setToggle={setToggle} />
      {toggle ?
      <div className='flex items-center justify-center'>
          <Form setToggle={setToggle} setCard={ setCard } />
        </div> :
        <div className='flex flex-wrap gap-4'>
          {card.map((elem)=><UserCard elem={elem} />)}
        </div>
      }
      
    </div>
  )
}

export default App