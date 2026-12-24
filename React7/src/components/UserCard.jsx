import React from 'react'

const UserCard = ({elem}) => {
  return (
      <div className='p-4 flex flex-col gap-5 border rounded-2xl'>
          <div className='h-70 rounded-2xl overflow-hidden border p-2'>
              <img className='object-fit h-full rounded-2xl' src={elem.imageURL} alt="" />
          </div>
          <div className='flex flex-col gap-3'>
              <h1>{ elem.name }</h1>
              <p>{ elem.email }</p>
              <p>{elem.contact}</p>
          </div>
          <div className='flex justify-between'>
              <button className='bg-red-500 py-2 px-5 rounded-xl cursor-pointer active:scale-95'>Delete</button>
              <button className='bg-green-500 py-2 px-5 rounded-xl cursor-pointer active:scale-95'>Update</button>
          </div>
        </div>
  )
}

export default UserCard