import React from 'react'

const Contact = (props) => {
  return (
      <div>
          <div>Contact</div>
          <h1>{props.name}</h1>
          <h1>{props.age}</h1>
      </div>
  )
}

export default Contact