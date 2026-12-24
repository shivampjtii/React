import React from 'react'

const NavBar = ({setToggle}) => {
  return (
      <div className='p-2 flex items-center justify-between'>
          <h1>Logoooo000</h1>
          <div className='flex gap-5 cursor-pointer'>
              <p>Home</p>
              <p>About</p>
              <p>Contact</p>
          </div>
          <button onClick={()=>setToggle((pre)=>!pre)} className='bg-red-500 py-2 px-5 rounded-xl cursor-pointer active:scale-95'>Create User</button>
    </div>
  )
}

export default NavBar