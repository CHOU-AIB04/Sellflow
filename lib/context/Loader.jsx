"use client"
import Image from 'next/image'
import { motion, AnimatePresence } from "framer-motion"
import React, { useState,createContext,useContext, useEffect, } from 'react'

const LoaderContext = createContext()
export default function Loader ({children}){
    const [Isvisible,Setisvisible] = useState(true)
    useEffect(()=>{
      const timer = setTimeout(() => {
            Setisvisible(false)
       }, 2000);
       return ()=> clearTimeout(timer)
    },[])

  return (
   <LoaderContext.Provider value={{Isvisible}}>
    {Isvisible ? (
        <AnimatePresence mode='wait'>
            <motion.div 
                initial={{ opacity: 0, y: 400 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 1, y: -400 }}
                transition={{ease: "easeOut", duration: 0.5 }} 
                className={`w-full h-screen bg-neutral-200 dark:bg-[#333333] absolute flex justify-center items-center`}
            >
                <Image src={"/logo_white.png"} alt='logo white' height={180} width={100} className='block dark:hidden loader'/>
                <Image src={"/logo_black.png"} alt='logo white' height={180} width={100} className='hidden dark:block'/>
            </motion.div>
            <motion.div className="absolute bottom-0 left-0 h-1 dark:bg-neutral-200 bg-[#333333]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2 }}
            > 
            </motion.div>
        </AnimatePresence>
       
    ) : 
    (
       children
    )
    }
    
   </LoaderContext.Provider>
     
  )
}

export const Useloader = ()=>useContext(LoaderContext)

