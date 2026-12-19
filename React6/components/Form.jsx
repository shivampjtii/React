import React, { useRef } from 'react'

const Form = () => {

    const handleForm = (e) => {
        e.preventDefault();

        console.log(inputRef.current.name.value)
        console.log(inputRef.current.email.value)
        console.log(inputRef.current.password.value)
    }
    const inputRef = useRef({
        name: "",
        email: "",
        password: ""
    });
  return (
      <div className='border rounded-2xl px-40 py-20'>
          <form className='flex flex-col gap-5' action="">
              <input ref={(e)=>inputRef.current.name = e} className='border rounded px-3 py-1 outline-0' type="text" placeholder='Name'/>
              <input ref={(e)=>inputRef.current.email = e} className='border rounded px-3 py-1 outline-0' type="text" placeholder='Email' />
              <input ref={(e)=>inputRef.current.password = e} className='border rounded px-3 py-1 outline-0' type="text" placeholder='Password' />
              <button onClick={handleForm} className='bg-red-500 rounded-2xl cursor-pointer py-3'>Submit</button>
          </form>
    </div>
  )
}

export default Form