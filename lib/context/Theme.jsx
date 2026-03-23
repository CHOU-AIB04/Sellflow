"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useTheme } from 'next-themes'


const ThemesContext = createContext()

export function ThemesProvider({ children }) {
  const { resolvedTheme,setTheme } = useTheme()
  const [Sidebaropen,SetSidebaropen] = useState()
  const [isDark, setIsDark] = useState(resolvedTheme === "dark")

  useEffect(()=>{
    setIsDark(resolvedTheme)
    console.log(Sidebaropen)
  },[resolvedTheme])

  return (
    <ThemesContext.Provider value={{ isDark, setIsDark, SetSidebaropen, Sidebaropen }}>
        {children} 
    </ThemesContext.Provider>
  )
}

export const UseThemeProvider = () => {
  const context = useContext(ThemesContext)
  if (!context) throw new Error("UseThemeProvider must be used within ThemesProvider")
  return context
}