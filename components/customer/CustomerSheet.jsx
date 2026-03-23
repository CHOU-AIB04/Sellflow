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
import OrderCard from "./OrderCard"

export default function RightSheet({ open, setOpen,Data }) {
  const [Orders, SetOrders] = useState(Data.orders)
  const [SelectedOrders, SetSelectedOrders] = useState(Orders)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent>
        <SheetHeader>
            <SheetTitle>Order Information</SheetTitle>
        </SheetHeader>
        <div  className={"px-4 mt-5"}>
          <Separator/>
        </div>
        <div className="grid grid-cols-2 gap-6 px-2 pt-1">
          <div className="flex items-center gap-2 col-span-2">
            <Label>ID :</Label>
            <Label className={"dark:text-neutral-300/50 font-bold"}>{Data.id}</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Full Name :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>{Data.fullName}</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Phone :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>{Data.phone}</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Total Orders :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>{Data.orders.length}</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>latestOrder :</Label>
             <Label className={"dark:text-neutral-300/50 font-bold"}>{Data.latestOrder}</Label>
          </div>
          <div className="flex items-center gap-2">
             <Label>Status :</Label>
             <Label className={`px-2 py-1 rounded text-xs font-medium ${Data.trusted ? 'bg-green-100 text-green-900' : 'bg-red-100 text-red-900'}`}>{Data.trusted ? "Trusted" : "Not Trusted"}</Label>
          </div>
        </div>
        <div  className={"px-4 mt-5"}>
          <Separator/>
        </div>
        <div className="grid grid-cols-5 px-1 gap-1 gap-y-1.5">
          <nav className="dark:bg-black/40 bg-black/80 rounded-xl border border-black h-6 text-white font-bold text-[11px] flex justify-center items-center cursor-pointer" onClick={() => SetSelectedOrders(Orders)}>All</nav>
          <nav className="dark:bg-orange-300/40 bg-orange-300/80 rounded-xl border border-orange-300 h-6 text-white font-bold text-[11px] flex justify-center items-center cursor-pointer" onClick={() => SetSelectedOrders(Orders.filter(o => o.status === "Pending"))}>Pending</nav>
          <nav className="dark:bg-green-500/40 bg-green-500/80 rounded-xl border border-green-100 h-6 text-white font-bold text-[11px] flex justify-center items-center cursor-pointer" onClick={() => SetSelectedOrders(Orders.filter(o => o.status === "Delivered"))}>Delivered</nav>
          <nav className="dark:bg-green-900/40 bg-green-900/80 rounded-xl border border-green-600/50 h-6 text-white font-bold text-[11px] flex justify-center items-center cursor-pointer" onClick={() => SetSelectedOrders(Orders.filter(o => o.status === "Confirmed"))}>Confirmed</nav>
          <nav className="dark:bg-cyan-500/50 bg-cyan-500/80 rounded-xl border border-cyan-500 h-6 text-white font-bold text-[11px] flex justify-center items-center cursor-pointer" onClick={() => SetSelectedOrders(Orders.filter(o => o.status === "Shipped"))}>Shipped</nav>
          <nav className="dark:bg-red-500/50 bg-red-500/80 rounded-xl border border-red-100 h-6 text-white font-bold text-[11px] flex justify-center items-center cursor-pointer" onClick={() => SetSelectedOrders(Orders.filter(o => o.status === "Cancelled"))}>Cancelled</nav>
        </div>
         <div className="flex flex-col px-4 pt-1 min-h-50 overflow-y-auto">
        {
          SelectedOrders.length !== 0 ? 
          SelectedOrders.map((order)=>{
            return <OrderCard OrderDetails={order} key={order.id}/>
          })
          : <p className="text-center">No orders found</p>
        }
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
