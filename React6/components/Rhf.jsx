import React from 'react'
import { useForm } from "react-hook-form";

const Rhf = () => {
    const { register, handleSubmit, reset, formState: {errors} } = useForm();
  return (
    <div className='border rounded-2xl px-40 py-20'>
          <form onSubmit={handleSubmit((data) => {
              console.log(data)
              reset();
        })} className='flex flex-col gap-5' action="">
              <input
                  {...register("name")}
                  className='border rounded px-3 py-1 outline-0'
                  type="text"
                  placeholder='Name' />
              <input 
                  {...register("email")}
                className='border rounded px-3 py-1 outline-0' 
                type="text" 
                placeholder='Email' />
              <input 
                  {...register("password")}
                className='border rounded px-3 py-1 outline-0' 
                type="text" 
                placeholder='Password' />
            <button className='bg-red-500 rounded-2xl cursor-pointer py-3'>Submit</button>
        </form>
    </div>
  )
}

export default Rhf