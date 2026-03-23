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
import { DatePickerWithRange } from '@/components/DataPicker'
import { customers } from '@/Test/Customer'
import RightSheet from '@/components/customer/CustomerSheet'
import SearchInput from '@/components/ui/SearchInput'


export default function CustomerLayout() {
  
  // this state for the orders that will be shown in the table after filtering it by the search input or the date picker
  const [FilteredOrders, setFilteredOrders] = useState(customers)

  // this state for the selected order in the table to show the details of it in the right sheet
  const [selectedCustomer, setSelectedCustomer] = useState(customers[0])

  // this open state for the right sheet to show the details of the order when we click on the order in the table
  const [open, setOpen] = useState(false)
  return (
    <>
     <RightSheet open={open} setOpen={setOpen} Data={selectedCustomer} />
    <div className='px-4 md:px-10'>
      <div className="w-full mb-5 flex flex-col md:flex-row justify-between items-start md:items-center md:gap-0 gap-5">
        <SearchInput Data={customers} property={"fullName"} SetState={setFilteredOrders} input_place_holder={"Client Name"}/>
        <DatePickerWithRange />
       </div>
     <Table>
      {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Customer Id</TableHead>
          <TableHead>Full Name</TableHead>
          <TableHead>Phone Number</TableHead>
          <TableHead>Total Orders</TableHead>
          <TableHead>Shipped Orders</TableHead>
          <TableHead>Confirmed Orders</TableHead>
          <TableHead>Canceled Orders</TableHead>
          <TableHead>Delivered Orders</TableHead>
          <TableHead>Pending Orders</TableHead>
        </TableRow>
      </TableHeader>
         <TableBody>
        {FilteredOrders.length > 0 ? (
          FilteredOrders.map((customer) => (

  <TableRow key={customer.id} onClick={() => {setOpen(true); setSelectedCustomer(customer)}} className={"cursor-pointer"}>
    <TableCell className="font-medium">{customer.id}</TableCell>
    <TableCell>{customer.fullName}</TableCell>
    <TableCell>{customer.phone}</TableCell>
    <TableCell>{customer.orders.length}</TableCell>
    <TableCell>{customer.orders.filter(order => order.status === "Shipped").length}</TableCell>
    <TableCell>{customer.orders.filter(order => order.status === "Confirmed").length}</TableCell>
    <TableCell>{customer.orders.filter(order => order.status === "Canceled").length}</TableCell>
    <TableCell>{customer.orders.filter(order => order.status === "Delivered").length}</TableCell>
    <TableCell>{customer.orders.filter(order => order.status === "Pending").length}</TableCell>
  </TableRow>
))
        ) : <TableRow><TableCell colSpan={8} className="text-center">No Customer found</TableCell></TableRow>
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
