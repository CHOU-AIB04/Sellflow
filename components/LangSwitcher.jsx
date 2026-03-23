"use client"
import React from "react"
import { Button } from "@/components/ui/button"
import en from "@/locale/en.json"
import ar from "@/locale/ar.json"
import fr from "@/locale/fr.json"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    ChevronDown,
} from "lucide-react"
import { useLangProvider } from "@/lib/context/lang-provider"

export default function LangSwitcher() {
    const {Lang,SetLang,Language,SetLanguage} = useLangProvider()

    const SwitchLang = (lang)=>{
       window.localStorage.setItem("lang",lang)
       SetLang(lang)
       SetLanguage(lang === "en" ? en : lang === "fr" ? fr : ar)
    }
 
  return (
    <DropdownMenu >
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className={"cursor-pointer"}>{Lang} <ChevronDown /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <div onClick={()=>SwitchLang("en")}>
            <DropdownMenuItem >en</DropdownMenuItem>
        </div>
        <div onClick={()=>SwitchLang("fr")}>
            <DropdownMenuItem>fr</DropdownMenuItem>
        </div>
        <div onClick={()=>SwitchLang("ar")}>
            <DropdownMenuItem>ar</DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
