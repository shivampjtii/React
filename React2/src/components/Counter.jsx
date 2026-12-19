import React, { useState } from 'react'

const Counter = () => {
    const [number, setNumber] = useState(0);

  return (
      <div onClick={()=>{setNumber(number+1)}}>Number is { number }</div>
  )
}

export default Counter