"use client"

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Hotels() {

  return (
    <div>
      <div className="">
      <motion.h1
      initial={{scale: 0.2, opacity: 0}}
      whileInView={{scale: 1, opacity: 1}}
      transition={{duration: 2}}
      className='text-5xl font-bold text-cyan-700 mt-10 text-center'>Top Best Hotels</motion.h1>
     <motion.div
     initial={{y: 50, opacity: 0}}
     whileInView={{y: 0, opacity: 1}}
     transition={{duration: 2}}
     className="grid sm:grid-cols-4 grid-cols-1 place-items-center items-center mt-20 space-y-10">
       <div className="bg-purple-600 w-65 h-80 rounded-[15px] flex flex-col items-center justify-center gap-5 hover:-translate-y-5 duration-500 hover:shadow-2xl hover:shadow-purple-600 hover:cursor-pointer">
        <Image src={"/Taj.jfif"} alt='' width={500} height={500}  
        className='w-50 h-30 rounded-lg'
        />
        <div className="">
        <p className='text-white text-[18px]'>Name: Taj</p>
        <p className='text-white text-[18px]'>Headquarters: Mumbai, 
          <br />India</p>
        <p className='text-white text-[18px]'>Id: 1</p>
        <p className='text-white text-[18px]'>Founded: 1903</p>
        </div>
      </div>
       <div className="bg-purple-600 w-65 h-80 rounded-[15px] flex flex-col items-center justify-center gap-5 hover:-translate-y-5 duration-500 hover:shadow-2xl hover:shadow-purple-600 hover:cursor-pointer">
        <Image src={"/OYO.jfif"} alt='' width={500} height={500}  
        className='w-50 h-30 rounded-lg'
        />
        <div className="">
        <p className='text-white text-[18px]'>Name: OYO</p>
        <p className='text-white text-[18px]'>Headquarters: Gurugram, 
          <br />India</p>
        <p className='text-white text-[18px]'>Id: 2</p>
        <p className='text-white text-[18px]'>Founded: 2012</p>
        </div>
      </div>
       <div className="bg-purple-600 w-65 h-80 rounded-[15px] flex flex-col items-center justify-center gap-5 hover:-translate-y-5 duration-500 hover:shadow-2xl hover:shadow-purple-600 hover:cursor-pointer">
        <Image src={"/rove.jfif"} alt='' width={500} height={500}  
        className='w-50 h-30 rounded-lg'
        />
        <div className="">
        <p className='text-white text-[18px]'>Name: Rove Hotels</p>
        <p className='text-white text-[18px]'>Headquarters: Dubai, 
          <br />UAE</p>
        <p className='text-white text-[18px]'>Id: 3</p>
        <p className='text-white text-[18px]'>Founded: 2016</p>
        </div>
      </div>
       <div className="bg-purple-600 w-65 h-80 rounded-[15px] flex flex-col items-center justify-center gap-5 hover:-translate-y-5 duration-500 hover:shadow-2xl hover:shadow-purple-600 hover:cursor-pointer">
        <Image src={"/Yotel.jfif"} alt='' width={500} height={500}  
        className='w-50 h-30 rounded-lg'
        />
        <div className="">
        <p className='text-white text-[18px]'>Name: YOTEL</p>
        <p className='text-white text-[18px]'>Headquarters: London, 
          <br />UK</p>
        <p className='text-white text-[18px]'>Id: 4</p>
        <p className='text-white text-[18px]'>Founded: 2007</p>
        </div>
      </div>
       <div className="bg-purple-600 w-65 h-80 rounded-[15px] flex flex-col items-center justify-center gap-5 hover:-translate-y-5 duration-500 hover:shadow-2xl hover:shadow-purple-600 hover:cursor-pointer">
        <Image src={"/rIXOS.jfif"} alt='' width={500} height={500}  
        className='w-50 h-30 rounded-lg'
        />
        <div className="">
        <p className='text-white text-[18px]'>Name: Rixos Hotels</p>
        <p className='text-white text-[18px]'>Headquarters: Dubai, 
          <br />UAE</p>
        <p className='text-white text-[18px]'>Id: 5</p>
        <p className='text-white text-[18px]'>Founded: 2000</p>
        </div>
      </div>
       <div className="bg-purple-600 w-65 h-80 rounded-[15px] flex flex-col items-center justify-center gap-5 hover:-translate-y-5 duration-500 hover:shadow-2xl hover:shadow-purple-600 hover:cursor-pointer">
        <Image src={"/Melia.jfif"} alt='' width={500} height={500}  
        className='w-50 h-30 rounded-lg'
        />
        <div className="">
        <p className='text-white text-[18px]'>Name: Melia</p>
        <p className='text-white text-[18px]'>Headquarters: Palma, 
          <br />de Mallorca, Spain</p>
        <p className='text-white text-[18px]'>Id: 6</p>
        <p className='text-white text-[18px]'>Founded: 1956</p>
        </div>
      </div>
       <div className="bg-purple-600 w-65 h-80 rounded-[15px] flex flex-col items-center justify-center gap-5 hover:-translate-y-5 duration-500 hover:shadow-2xl hover:shadow-purple-600 hover:cursor-pointer">
        <Image src={"/Aman.jfif"} alt='' width={500} height={500}  
        className='w-50 h-30 rounded-lg'
        />
        <div className="">
        <p className='text-white text-[18px]'>Name: Aman</p>
        <p className='text-white text-[18px]'>Headquarters: Baar, 
          <br />Switzerland</p>
        <p className='text-white text-[18px]'>Id: 7</p>
        <p className='text-white text-[18px]'>Founded: 1988</p>
        </div>
      </div>
       <div className="bg-purple-600 w-65 h-80 rounded-[15px] flex flex-col items-center justify-center gap-5 hover:-translate-y-5 duration-500 hover:shadow-2xl hover:shadow-purple-600 hover:cursor-pointer">
        <Image src={"/Hilton.jfif"} alt='' width={500} height={500}  
        className='w-50 h-30 rounded-lg'
        />
        <div className="">
        <p className='text-white text-[18px]'>Name: Hilton</p>
        <p className='text-white text-[18px]'>Headquarters: McLean, 
          <br />Virginia, USA</p>
        <p className='text-white text-[18px]'>Id: 8</p>
        <p className='text-white text-[18px]'>Founded: 1919</p>
        </div>
      </div>
    <div className="flex sm:flex-row flex-col items-center justify-center gap-10 sm:ml-240">
         <div className="bg-purple-600 w-65 h-80 rounded-[15px] flex flex-col items-center justify-center gap-5 hover:-translate-y-5 duration-500 hover:shadow-2xl hover:shadow-purple-600 hover:cursor-pointer">
        <Image src={"/Ibis.jfif"} alt='' width={500} height={500}  
        className='w-50 h-30 rounded-lg'
        />
        <div className="">
        <p className='text-white text-[18px]'>Name: Ibis</p>
        <p className='text-white text-[18px]'>Headquarters: Issy-les-
          <br />Moulineaux, France</p>
        <p className='text-white text-[18px]'>Id: 9</p>
        <p className='text-white text-[18px]'>Founded: 1974</p>
        </div>
      </div>
       <div className="bg-purple-600 w-65 h-80 rounded-[15px] flex flex-col items-center justify-center gap-5 hover:-translate-y-5 duration-500 hover:shadow-2xl hover:shadow-purple-600 hover:cursor-pointer">
        <Image src={"/Moxy.jfif"} alt='' width={500} height={500}  
        className='w-50 h-30 rounded-lg'
        />
        <div className="">
        <p className='text-white text-[18px]'>Name: Moxy Hotels</p>
        <p className='text-white text-[18px]'>Headquarters: Bethesda,
          <br />Maryland, USA</p>
        <p className='text-white text-[18px]'>Id: 10</p>
        <p className='text-white text-[18px]'>Founded: 2014</p>
        </div>
      </div>
    </div>
     </motion.div>
     </div>
    </div>
  )
}