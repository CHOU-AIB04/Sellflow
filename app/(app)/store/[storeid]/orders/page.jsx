"use client"
import React, { useEffect, useState } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import PaginationComponent from '@/components/Pagination'
import { Input } from "@/components/ui/input"
import StoreSelection from '@/components/StoreSelection'
import { DatePickerWithRange } from '@/components/DataPicker'
import { FolderOutput } from 'lucide-react'
import RightSheet from '@/components/order/OrderSheet'
import { useSearchParams,useRouter } from 'next/navigation'
import { orders } from '@/Test/Order'


export default function page() {
  const params = useSearchParams()
  const router = useRouter()
  const status = params.get("status")
  const [FilteredOrders, setFilteredOrders] = useState(()=>{
  if(status){
    return orders.filter(order => order.status.toLowerCase() === status.toLowerCase())
  }else{
    return orders
  }
})
useEffect(()=>{
  if(status){
     const newfilter = orders.filter((order)=> order.status.toLocaleLowerCase() === status?.toLocaleLowerCase())
    setFilteredOrders(newfilter)
    console.log(FilteredOrders); 
  }

},[status])
  const [open, setOpen] = useState(false)
  const NameFilter = (value) => {
    console.log(value)
    router.push(`?status=${status}&search=${value}`)
    const newfilter = orders.filter((order) => order.status.toLocaleLowerCase() === status?.toLocaleLowerCase() && order.fullName.toLocaleLowerCase().includes(value.toLocaleLowerCase() ))
    setFilteredOrders(newfilter)
  }
  return (
    <>
     <RightSheet open={open} setOpen={setOpen} />
    <div className='px-4 md:px-10'>
      <div className="w-full mb-5 flex flex-col md:flex-row justify-between items-start md:items-center md:gap-0 gap-5">
        <div className='w-87.5 space-y-2'>
          <p>Search</p>
          <Input placeholder="Client Name" onChange={(e)=>NameFilter(e.target.value)}/>
        </div>
        <DatePickerWithRange />
       </div>
     <Table>
      {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Order Id</TableHead>
          <TableHead>Full Name</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Adresse</TableHead>
          <TableHead>Product</TableHead>
          <TableHead>Quatity</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Total Price</TableHead>

        </TableRow>
      </TableHeader>
         <TableBody>
        {FilteredOrders.length > 0 ? (
          FilteredOrders.map((order) => (

  <TableRow key={order.id} onClick={() => setOpen(true)} className={"cursor-pointer"}>
    <TableCell className="font-medium">{order.id}</TableCell>
    <TableCell>{order.fullName}</TableCell>
    <TableCell>{order.phone}</TableCell>
    <TableCell>{order.address}</TableCell>
    <TableCell>{order.product}</TableCell>
    <TableCell>{order.quantity}</TableCell>
    <TableCell>
      <span
        className={`px-2 py-1 rounded text-xs font-medium ${
          order.status === "Delivered"
            ? "bg-green-100 text-green-700"
            : order.status === "Pending"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-blue-100 text-blue-700"
        }`}
      >
        {order.status}
      </span>
    </TableCell>
    <TableCell>{order.date}</TableCell>
    <TableCell className="text-right">{order.totalPrice}</TableCell>
  </TableRow>
))
        ) : <TableRow><TableCell colSpan={8} className="text-center">No orders found</TableCell></TableRow>
}
  </TableBody>
    </Table>
    {
      FilteredOrders.length > 10 && 
      <div className="w-full flex items-center justify-end mt-4 mb-4">
        <PaginationComponent />
      </div>
    }
    </div>
    </>
  )
}
