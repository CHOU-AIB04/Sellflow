"use client"
import React from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Delete, EllipsisVertical, Pause, Pencil, Play } from 'lucide-react'
const Dots = ({status}) => {
  return (
     <DropdownMenu>
      <DropdownMenuTrigger  asChild>
        <EllipsisVertical size={18} className='transition-all duration-300 hover:scale-105 hover:text-neutral-400 cursor-pointer'/>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <Pencil />
          Edit
        </DropdownMenuItem>
        {status !== "public" ? (
        <DropdownMenuItem>
          <Play />
          Publish
        </DropdownMenuItem> )
        : (
        <DropdownMenuItem>
          <Pause />
          Draft
        </DropdownMenuItem>
        )
      }
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Delete />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default Dots