"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Footer() {
  return (
    <div>
        <motion.div
        initial={{y: 20, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 2}}
        className="bg-black w-full sm:h-80 h-130 mt-30 p-10 flex sm:flex-row flex-col sm:gap-0 gap-10 items-center">
            <motion.div
            initial={{y: 20, opacity: 0}}
            whileInView={{y: 0, opacity: 1}}
            transition={{duration: 2}}
            className="">
                <h1 className='text-white font-bold text-2xl sm:text-left text-center'>Navs</h1>
             <div className="flex flex-col mt-5 leading-8">
                   <Link href={"/"} className='text-white sm:text-left text-center'>HOME</Link>
                <Link href={"/about"} className='text-white sm:text-left text-center'>ABOUT</Link>
                <Link href={"/hotel"} className='text-white sm:text-left text-center'>HOTELS</Link>
                <Link href={"/number"} className='text-white sm:text-left text-center'>CONTACT US</Link>
             </div>
            </motion.div>
            <motion.div
            initial={{y: 20, opacity: 0}}
            whileInView={{y: 0, opacity: 1}}
            transition={{duration: 2}}
            className="sm:ml-50">
                <Link href={"/bookroom"}>
                <h1 className='text-white sm:text-3xl font-bold'>Reserve your Room, Now!</h1>
                </Link>
            </motion.div>
            <div className="sm:ml-40">
                <motion.h1
            initial={{y: 20, opacity: 0}}
            whileInView={{y: 0, opacity: 1}}
            transition={{duration: 2}}
                className='text-white text-2xl'>Subscribe to our Pages</motion.h1>
                <motion.div
                initial={{scale: 0.3, opacity: 0}}
                whileInView={{scale: 1, opacity: 1}}
                transition={{duration: 1.5}}
                className="flex items-center gap-10 mt-10">
                    <Image src={"/twitter.png"} alt='' width={500} height={500} 
                    className='w-10 hover:cursor-pointer'
                    />
                    <Image src={"/youtube.png"} alt='' width={500} height={500} 
                    className='w-10 hover:cursor-pointer'
                    />
                    <Image src={"/faceb.png"} alt='' width={500} height={500} 
                    className='w-10 hover:cursor-pointer'
                    />
                </motion.div>
            </div>
        </motion.div>
    </div>
  )
}
