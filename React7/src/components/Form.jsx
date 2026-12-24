import React from 'react'
import {useForm} from "react-hook-form"

const Form = ({setToggle, setCard}) => {
    
    const { register, reset, handleSubmit, formState: {errors} } = useForm();

  return (
      <div className='flex flex-col gap-3 border px-20 py-10 rounded-2xl h-full'>
          <h1 className='text-2xl'>Create User</h1>
          <form onSubmit={handleSubmit((data) => {
              setCard(pre => [...pre, data]);
              setToggle(pre=>!pre)
              console.log(data)
              reset();
          })} className='flex flex-col gap-4'>
              <input {...register("imageURL")} className='outline-0 border rounded p-2' type="text" placeholder='Image URL' />
              <input {...register("name")} className='outline-0 border rounded p-2' type="text" placeholder='Name' />
              <input {...register("email")} className='outline-0 border rounded p-2' type="email" placeholder='Email' />
              <input {...register("contact")} className='outline-0 border rounded p-2' type="text" placeholder='Contact' />
              <button className='bg-red-500 py-2 px-5 rounded-xl cursor-pointer active:scale-95'>Create</button>
          </form>
    </div>
  )
}

export default Form