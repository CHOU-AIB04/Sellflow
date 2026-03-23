"use client"
import React from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from 'lucide-react'
import { CldImage } from 'next-cloudinary'
export default function VariantPicSwitcher({pics}){
  return (
     <DropdownMenu>
      <DropdownMenuTrigger  asChild>
        <ChevronDown size={18} className='transition-all duration-300 hover:scale-105 hover:text-neutral-400 cursor-pointer'/>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <CldImage width="40" height="40" src="Gemini_Generated_Image_p4ei8sp4ei8sp4ei_fxnzal" alt="User avatar" className="rounded-lg w-10 h-10" />
        </DropdownMenuItem>
        <DropdownMenuSeparator />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}