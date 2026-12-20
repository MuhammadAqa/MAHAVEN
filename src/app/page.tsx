"use client"

import Image from 'next/image';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import Typewriter from "typewriter-effect";
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { motion } from 'framer-motion';
import { useEffect, useState } from "react"

export default function Web() {


   const [count, setCount] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => {
      setCount((office) => {
        if (office >= 10) {
          clearInterval(timer);
          return 10;
        }

        return office + 0.5
      })
    }, 200);
  }, [])

  return (
    <div>
            <motion.div
            initial={{y: 30, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            transition={{duration: 2}}
            className="text-5xl font-bold text-center text-purple-600 sm:mt-0 mt-20">
       +{count} VIP Hotels
      </motion.div>
     <motion.div
     initial={{y: 20, opacity: 0}}
     animate={{y: 0, opacity: 1}}
     transition={{duration: 2}}
     className="flex flex-col gap-10 pt-10 items-center justify-center">
       <h1 className='sm:text-4xl text-2xl font-chalky text-center text-purple-700'>
        Find Your Favorite Hotel in MAHAVEN!
        </h1>
        <input type="text" placeholder='Search for your ideal Hotel'
        className='outline-none border-2 border-l-0 border-r-0 border-purple-500 sm:w-150 w-100 h-15 rounded-full placeholder: text-gray-500 text-[17px] pl-3'
        />
         <Typewriter
        className='text-2xl text-gray-100 font-thin bg-purple-700'
        options={{
          strings: ["MAHAVEN.COM"],
          autoStart: true,
          loop: true
        }}
        />
     </motion.div>
     <motion.div
     initial={{y: 20, opacity: 0}}
     whileInView={{y: 0, opacity: 1}}
     transition={{duration: 2}}
     className="pt-50">
      <h1 className='sm:text-3xl text-2xl font-bold text-center'>How to find a good Hotel with <span className='text-pink-500'>MAHaven.com</span>?</h1>
      <p className='text-center sm:font-normal font-semibold sm:text-[17px] text-[11px] mt-5'>At <span className='text-pink-700'>MAHaven</span>, we make finding the right hotel simple and stress-free.
        <br /> We help you discover comfortable accommodations that match 
        <br />your budget, preferences, and travel needs.
        <br /> By bringing important information such as hotel locations, prices,
        <br /> facilities, and guest reviews together, we make it easier to compare
        <br /> your options and choose a place where you can feel comfortable and enjoy your stay.
        <br /> Your perfect stay starts with <span className='text-pink-700'>MAHaven</span>!</p>
     </motion.div>
     <div className="">
      <motion.h1
      initial={{scale: 0.2, opacity: 0}}
      whileInView={{scale: 1, opacity: 1}}
      transition={{duration: 2}}
      className='text-5xl font-bold text-cyan-700 mt-40 text-center'>Top Best Hotels</motion.h1>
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
        <div className="flex items-center justify-center mt-50">
           <div className="sm:w-280 w-115">
          <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{clickable: true}}
          autoplay={{delay: 2000}}
          slidesPerView={1}
          loop={true}
          >
            <SwiperSlide
            className=''
            >
              <Image src={"/Aman.jfif"} alt='' width={500} height={500} 
              className='w-200 h-120 sm:ml-40'
              />
              <h1 className='text-4xl font-bold text-center -mt-10 text-white'>Aman</h1>
            </SwiperSlide>
            <SwiperSlide
            className=''
            >
              <Image src={"/OYO.jfif"} alt='' width={500} height={500} 
              className='w-200 h-120 ml-40'
              />
              <h1 className='text-4xl font-bold text-center -mt-10 text-white'>OYO</h1>
            </SwiperSlide>
            <SwiperSlide
            className=''
            >
              <Image src={"/Ibis.jfif"} alt='' width={500} height={500} 
              className='w-200 h-120 ml-40'
              />
              <h1 className='text-4xl font-bold text-center -mt-10 text-white'>Ibis</h1>
            </SwiperSlide>
            <SwiperSlide
            className=''
            >
              <Image src={"/Melia.jfif"} alt='' width={500} height={500} 
              className='w-200 h-120 ml-40'
              />
              <h1 className='text-4xl font-bold text-center -mt-10 text-white'>Melia</h1>
            </SwiperSlide>
            <SwiperSlide
            className=''
            >
              <Image src={"/Moxy.jfif"} alt='' width={500} height={500} 
              className='w-200 h-120 ml-40'
              />
              <h1 className='text-4xl font-bold text-center -mt-10 text-white'>Moxy</h1>
            </SwiperSlide>
            <SwiperSlide
            className=''
            >
              <Image src={"/Hilton.jfif"} alt='' width={500} height={500} 
              className='w-200 h-120 ml-40'
              />
              <h1 className='text-4xl font-bold text-center -mt-10 text-white'>Hilton</h1>
            </SwiperSlide>
            <SwiperSlide
            className=''
            >
              <Image src={"/Rixos.jfif"} alt='' width={500} height={500} 
              className='w-200 h-120 ml-40'
              />
              <h1 className='text-4xl font-bold text-center -mt-10 text-white'>Rixos</h1>
            </SwiperSlide>
            <SwiperSlide
            className=''
            >
              <Image src={"/rove.jfif"} alt='' width={500} height={500} 
              className='w-200 h-120 ml-40'
              />
              <h1 className='text-4xl font-bold text-center -mt-10 text-white'>Rove</h1>
            </SwiperSlide>
            <SwiperSlide
            className=''
            >
              <Image src={"/Taj.jfif"} alt='' width={500} height={500} 
              className='w-200 h-120 ml-40'
              />
              <h1 className='text-4xl font-bold text-center -mt-10 text-white'>Taj</h1>
            </SwiperSlide>
            <SwiperSlide
            className=''
            >
              <Image src={"/Yotel.jfif"} alt='' width={500} height={500} 
              className='w-200 h-120 ml-40'
              />
              <h1 className='text-4xl font-bold text-center -mt-10 text-white'>Yotel</h1>
            </SwiperSlide>
          </Swiper>
     </div>
        </div>
    </div>
  )
}
