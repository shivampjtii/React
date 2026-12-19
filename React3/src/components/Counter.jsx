import React from 'react'
import { useState } from 'react'

const Counter = () => {

    const [number, setNumber] = useState(0)

  return (
      <div onClick={() => {
          setNumber(pre => pre+1)
          setNumber(pre => pre+1)
          setNumber(pre => pre+1)
      }}>{ number }</div>
  )
}

export default Counter