import React, { useState } from 'react'

const App = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value })
  }
  
  

  return (
    <div className='h-screen bg-black text-white flex items-center justify-center'>
      <div className='flex flex-col gap-5 border rounded-2xl px-30 py-10'>
        <h1 className='text-3xl'>Form</h1>
        <input name='name' className='border rounded px-2 py-1' onChange={handleChange} value={ formData.name } type="text" placeholder='name' />
          <input name='email' className='border rounded px-2 py-1' onChange={handleChange} value={formData.email} type="text" placeholder='email' />
          <input name='password' className='border rounded px-2 py-1' onChange={handleChange} value={formData.password} type="password"  placeholder='password'/>
          <button className='bg-red-500 px-4 py-2 rounded-2xl cursor-pointer active:scale-95' onClick={()=>console.log(formData)}>Submit</button>
      </div>
    </div>
  )
}
export default App