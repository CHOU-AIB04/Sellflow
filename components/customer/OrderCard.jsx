import React from 'react'
import { cld } from "@/lib/Cloudinary";
import {AdvancedImage} from '@cloudinary/react';
import { Separator } from "../ui/separator"
import { SheetDescription, SheetTitle } from '../ui/sheet';


const OrderCard = ({OrderDetails}) => {
    const img = cld.image("Gemini_Generated_Image_p4ei8sp4ei8sp4ei_fxnzal")
  return (
     <div className="grid grid-cols-4 gap-2 mb-2">
           <AdvancedImage cldImg={img} className="rounded-3xl w-20 col-span-1" />
           <div className="w-full col-span-3 flex flex-col gap-1 pl-0 md:pl-4">
            <div className="flex justify-between items-center">
              <SheetTitle>{OrderDetails.product}</SheetTitle>
              <nav className={`rounded-xl border font-bold text-[9px] w-12.5 flex justify-center items-center ${OrderDetails.status === 'Delivered' ? 'dark:bg-green-500/40 bg-green-500/80' : OrderDetails.status === 'Shipped' ? 'dark:bg-cyan-500/50 bg-cyan-500/80' : OrderDetails.status === 'Pending' ? 'dark:bg-orange-300/40 bg-orange-300/80' : OrderDetails.status === 'Confirmed' ? 'dark:bg-green-900/40 bg-green-900/80' : 'dark:bg-red-500/50 bg-red-500/80'}`}>
                {OrderDetails.status}
              </nav>
            </div>
            <div className="flex justify-between items-center">
              <SheetDescription className={"flex items-center gap-2"}>
              <p>2 * 500ML ,</p>
              <p>3 * 250ML</p>
            </SheetDescription>
            <SheetDescription className={"flex items-center gap-2 font-bold"}>
              {OrderDetails.total} DH
            </SheetDescription>
            </div>
            <SheetDescription className={"flex items-center gap-2"}>
              {OrderDetails.orderDate}
            </SheetDescription>
           </div>
             <Separator className={"col-span-4"}/>
          </div>
  )
}

export default OrderCard