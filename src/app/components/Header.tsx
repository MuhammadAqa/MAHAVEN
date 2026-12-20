"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

const headernav = [
  { id: 1, title: "HOME", href: "/" },
  { id: 2, title: "ABOUT", href: "/about" },
  { id: 3, title: "HOTELS", href: "/hotel" },
  { id: 4, title: "CONTACT US", href: "/number" },
];

export default function Header() {
  const [menu, setmenu] = useState(false)
  const usepath = usePathname();

  const menuha = () => {
    setmenu(!menu)
  }
  return (
   <div className="">
     <motion.div
     initial={{y: 20, opacity: 0}}
     animate={{y: 0, opacity: 1}}
     transition={{duration: 2}}
     className="p-10 flex justify-between items-center">
      <Link href={"/"}>
        <div className="">
            <Image src={"/logo.png"} title="MAHaven.com" alt="MAHaven.com" width={500} height={500} 
            className="sm:w-30 sm:h-30 w-20 h-20"
            />
        </div>
      </Link>
      <div className="sm:flex hidden gap-10">
        {headernav.map((wya) => (
          <div className="" key={wya.id}>
            <Link
              href={wya.href}
              className={
                usepath === wya.href
                  ? "bg-red-600 w-30 h-12 font-semibold flex items-center justify-center rounded-3xl text-white"
                  : "hover:bg-red-600 w-30 h-12 duration-700 hover:text-white flex rounded-full items-center justify-center font-semibold"
              }
            >
              {wya.title}
            </Link>
          </div>
        ))}
      </div>
    <Link href={"/bookroom"}>
    <div className="sm:flex hidden">
      <Image src={"/book.png"} alt="Reservation" width={500} height={500} 
      className="w-50 h-20" title="Reserve Your Room"
      />
    </div>
    </Link>
    <button onClick={menuha} className="sm:hidden hover:cursor-pointer">
      {menu ? <X size={20} /> : <Menu size={20} /> }
    </button>
    </motion.div>
        {menu && (
          <div className="flex sm:gap-10 bg-white shadow-[0_0_20px_black] w-70 h-auto sm:flex-row flex-col items-center sm:py-0 py-5 sm:ml-0 ml-25">
        {headernav.map((wya) => (
          <div className="" key={wya.id}>
            <Link
              href={wya.href}
              className={
                usepath === wya.href
                  ? "bg-red-600 w-50 h-12 font-semibold flex items-center justify-center rounded-3xl text-white"
                  : "hover:bg-red-600 w-50 h-12 duration-700 hover:text-white flex rounded-full items-center justify-center font-semibold"
              }
            >
              {wya.title}
            </Link>
          </div>
        ))}
          <Link href={"/bookroom"}>
    <div className="">
      <Image src={"/book.png"} alt="Reservation" width={500} height={500} 
      className="w-50 h-20"
      />
    </div>
    </Link>
      </div>
    )}
   </div>
  );
}
