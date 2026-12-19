import React from 'react'
import { useState } from 'react';

const Register = ({ setFlag, setUserData }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password:""
    })

    const handleForm = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormData({
            name: "",
            email: "",
            password:""
        })
        setUserData(pre=>[...pre, formData]);
    }

    return (
      <div className='px-20 py-10 flex flex-col gap-5 border w-1/3 rounded-2xl'>
          <h1>Register</h1>
        <form className='flex flex-col gap-5' action="">
          <input onChange={handleForm} className='border rounded p-2' type="text" placeholder='Name' value={formData.name} name='name'/>
          <input onChange={handleForm} className='border rounded p-2' type="text" placeholder='Email' value={formData.email} name='email'/>
          <input onChange={handleForm} className='border rounded p-2' type="text" placeholder='Password' value={formData.password} name='password'/>
          <button onClick={handleSubmit} className='bg-red-500 rounded-2xl active:scale-95 py-3 cursor-pointer'>Login</button>
        </form>
        <p>Didn't have an account? <span className='cursor-pointer text-red-500' onClick={()=>setFlag(false)}>Login</span></p>
      </div>
  )
}

export default Register