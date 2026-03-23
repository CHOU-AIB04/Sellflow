"use client"
import React from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'

const ThemeSwitcher = () => {
    const { resolvedTheme,setTheme } = useTheme()
    const SwitchThemes = ()=>{
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }
  return (
     <button className='p-2 duration-300 cursor-pointer hover:scale-105 bg-neutral-500/30 rounded-full shadow-2xl shadow-yellow-400/70' onClick={SwitchThemes}><Moon size={16} className='hidden dark:block'/> <Sun size={16} className='block dark:hidden'/></button>
  )
}

export default ThemeSwitcher