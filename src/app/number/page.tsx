"use client"

import { motion } from "framer-motion"

export default function page() {
  return (
    <div>
      <motion.div
      initial={{y: 10, opacity: 0}}
      animate={{y: 0, opacity: 1}}
      transition={{duration: 2}}
      className="flex flex-col gap-2 justify-center items-center sm:mt-0 mt-20">
        <input type="text" placeholder="Enter your full Name" 
        className="border-none outline-none shadow-sm rounded-sm shadow-black sm:w-140 w-100 h-10 pl-4"
        />
       
        <input type="email" placeholder="Enter your Email Address" 
        className="border-none outline-none shadow-sm rounded-sm shadow-black sm:w-140 w-100 h-10 pl-4"
        />
      
       <input type="number" placeholder="Enter your Phone number" 
        className="border-none outline-none shadow-sm rounded-sm shadow-black sm:w-140 w-100 h-10 pl-4"
        /> 
        <input type="text" placeholder="Your Request" 
        className="border-none outline-none shadow-sm rounded-sm shadow-black sm:w-140 w-100 h-20 pl-4"
        />
        <button className="bg-black w-35 h-12 rounded-full text-white mt-10 hover:bg-gray-700">Submit</button>
      </motion.div>
    </div>
  )
}
