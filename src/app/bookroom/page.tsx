"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function Booking() {
    return (
     <div className="">
      <motion.h1
      initial={{y: 10, opacity: 0}}
      animate={{y: 0, opacity: 1}}
      transition={{duration: 2}}
      className="text-2xl font-bold text-center sm:mb-5 sm:mt-0 mt-10">Reservation form</motion.h1>
      <motion.div
     initial={{scale: 0.1, opacity: 0}}
     animate={{scale: 1, opacity: 1}}
     transition={{duration: 2}}
     className="flex items-center justify-center sm:mt-0 mt-20">
           <div className="flex sm:flex-row flex-col items-center justify-center gap-20 border p-10 sm:w-190 w-110">
      <div className="flex flex-col gap-5 items-left justify-center"
      
      >
            <div className="flex items-center gap-3">
              <figcaption>
                Hotel Name:
            </figcaption>
            <input type="text"
            className="border-2 w-30 h-10 rounded-sm flex items-center justify-center text-center font-black"
            />
          </div>
          <div className="flex items-center gap-3">
              <figcaption>
                Id:
            </figcaption>
            <input type="text"
            className="border-2 w-10 h-10 rounded-sm flex items-center justify-center text-center font-black"
            />
          </div>
          <div className="flex items-center gap-3">
              <figcaption>
                Country:
            </figcaption>
            <input type="text"
            className="border-2 w-30 h-10 rounded-sm flex items-center justify-center text-center font-black"
            />
          </div>
            <div className="flex items-center gap-3">
              <figcaption>
                How many rooms?
            </figcaption>
            <input type="text"
            className="border-2 w-10 h-10 rounded-sm flex items-center justify-center text-center font-black"
            />
          </div>
          <button className="bg-blue-600 w-50 h-13 rounded-full text-white hover:bg-blue-500">Submit Reservation</button>
      </div>
      <div className="">
        <Image src={"/moon.png"} alt="" width={500} height={500} 
        className="w-90 h-90 rounded-lg"
        />
      </div>
        </div>
     </motion.div>
     </div>
    )
}