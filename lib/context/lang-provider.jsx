"use client"
import React, { useState,useContext,createContext, useEffect } from 'react'
import en from "@/locale/en.json"
import ar from "@/locale/ar.json"
import fr from "@/locale/fr.json"

const LangContext = createContext()

export default function LangProvider ({children}){
    const [Lang,SetLang] = useState("en")
    const [Language,SetLanguage] = useState(en)
    useEffect(()=>{
       let currentlang = window.localStorage.getItem("lang")
        if (!currentlang) {
          window.localStorage.setItem("lang", "en")   
          SetLang("en")
          SetLanguage(en)
        }else{
            SetLang(currentlang)
            SetLanguage(Lang === "en" ? en : Lang === "ar" ? ar : fr)
        }
    },[Lang])
  return (
    <LangContext.Provider value={{Lang,SetLang,Language,SetLanguage}}>
      {children}
    </LangContext.Provider>
  )
}

export const useLangProvider = ()=> useContext(LangContext)
