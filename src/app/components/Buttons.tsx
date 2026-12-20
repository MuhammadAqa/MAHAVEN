"use client"

import { useState } from "react"

export default function Buttons() {


      
  const [calculate, setcalculate] = useState<number>(0)

  const plus = () => {
    setcalculate(calculate + 1)
  }



  const zero = () => {
    setcalculate(0)
  }

  const minus = () => {
    setcalculate(calculate - 1)
  }


  return (
    <div>
         <p>{calculate}</p>
      <button
      onClick={plus}
      className='bg-purple-600 px-10 py-5 text-yellow-50'
      >Add</button>

      <button 
      onClick={zero}
      >Back to 0</button>
      <button 
      onClick={minus}
      >Decrease</button>
    </div>
  )
}
