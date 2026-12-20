"use client"

import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="">
        <motion.div
     initial={{y: 20, opacity: 0}}
     whileInView={{y: 0, opacity: 1}}
     transition={{duration: 2}}
     className="pt-10">
      <h1 className='sm:text-3xl text-2xl font-bold text-center'>How to find a good Hotel with <span className='text-pink-500'>MAHaven.com</span>?</h1>
      <p className='text-center sm:font-normal font-semibold sm:text-[17px] text-[11px] mt-5'>At <span className='text-pink-700'>MAHaven</span>, we make finding the right hotel simple and stress-free.
        <br /> We help you discover comfortable accommodations that match 
        <br />your budget, preferences, and travel needs.
        <br /> By bringing important information such as hotel locations, prices,
        <br /> facilities, and guest reviews together, we make it easier to compare
        <br /> your options and choose a place where you can feel comfortable and enjoy your stay.
        <br /> Your perfect stay starts with <span className='text-pink-700'>MAHaven</span>!</p>
     </motion.div>
    </div>
  )
}
