import React from 'react'

const Card = ({ userData }) => {
  return (
      <div className='border rounded-2xl p-3'>
          <h1>{userData.name}</h1>
          <p>{ userData.email }</p>
    </div>
  )
}

export default Card