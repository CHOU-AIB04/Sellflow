import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React from "react"

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useState } from "react"
import { Separator } from "../ui/separator"
import { ExternalLink } from "lucide-react"
import { CldImage } from "next-cloudinary"

export default function RightSheet({ open, setOpen }) {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent>
        <SheetHeader>
          <div className="grid grid-cols-4 gap-2">
              <CldImage width="80" height="80" src="Gemini_Generated_Image_p4ei8sp4ei8sp4ei_fxnzal" alt="User avatar" className="w-20 col-span-1 rounded-3xl" />
           <div className="w-full col-span-3 flex flex-col gap-2 pl-4">
            <SheetTitle>Cannet Coka</SheetTitle>
            <SheetDescription className={"flex items-center gap-2"}>
              <p>2 * 500ML</p>
              <p>3 * 250ML</p>
            </SheetDescription>
            <SheetDescription className={"flex items-center gap-2"}>
              20/02/2026 : 10:30 AM
            </SheetDescription>
           </div>
          </div>
        </SheetHeader>
        <div  className={"px-10 mt-5"}>
          <Separator/>
        </div>
        <div className="grid grid-cols-2 gap-6 px-4 pt-1">
          <p className="col-span-2">Order Information</p>
          <div className="flex items-center gap-2">
            <Label>ID :</Label>
            <Label className={"dark:text-neutral-300/50 font-bold"}>ORD001</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Full Name :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>John Doe</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Phone :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>0123456789</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Product :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>Cannet Coka</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Quatity :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>2</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Status :</Label>
             <Label className={"px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700"}>Delivered</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Total Price :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>1500 MAD</Label>
          </div>
           <div className="flex items-center gap-2 col-span-2">
             <Label>Adresse :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>123 Main Street, City, Country</Label>
          </div>
        </div>
        <div  className={"px-10 mt-5"}>
          <Separator/>
        </div>
         <div className="grid grid-cols-2 gap-6 px-4 pt-1">
          <p className="col-span-2 font-bold">Delivery Infos</p>
          <div className="flex items-center gap-2">
            <Label>ID :</Label>
            <Label className={"dark:dark:text-neutral-300/50 font-bold"}>ORD001</Label>
          </div>
          <div className="flex items-center gap-2">
            <Label>Company Name :</Label>
            <Label className={"dark:text-neutral-300/50 font-bold"}>Amana</Label>
          </div>
           <div className="flex items-center gap-2">
             <Label>Status :</Label>
             <Label className={"px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-900"}>Livré</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Total Price :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>1500 MAD</Label>
          </div>
          <div className="flex items-center gap-2 col-span-2">
             <Label>Tracking Code :</Label>
             <a href="https://facebook.com" className="text-[14px] flex items-center gap-1 transition-all duration-150 hover:underline "> Tracking Code <ExternalLink size={14}/></a>

          </div>
        </div>
        <SheetFooter>
          <Button variant="outline" className="bg-red-700 dark:bg-red-700 text-white">Cancel</Button>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
