import React from 'react'
import Counter from './components/Counter'

const App = () => {

  const products = () => {
    const data = axios.get("https://dummyjson.com/products")
  }


  return (
    <div className='h-screen bg-black text-white'>
      <Counter/>
    </div>
  )
}

export default App