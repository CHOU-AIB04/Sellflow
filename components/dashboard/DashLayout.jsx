import React from 'react'
import DataCard from "@/components/dashboard/DataCard";
import LPTable from "@/components/dashboard/LPTable";
import OrderStatusChart from "@/components/dashboard/OrderStatusChart";
import TrafficChart from "@/components/dashboard/TrafficChart";
import { DatePickerWithRange } from "@/components/DataPicker";

const DashLayout = () => {
  return (
    <div className=" w-full h-screen p-3 md:p-6">
       <div className="w-full mb-5 flex justify-between items-center">
        <DatePickerWithRange />
       </div>
       <section className="grid grid-cols-2 h-auto md:h-32 md:grid-cols-4 gap-3 md:gap-5 items-center">
        <DataCard card_title={"Orders"} back={"gold"} cart_number={2000} symbol={""} card_growth={20} prefix={"+"}/>
        <DataCard card_title={"Net Profit"} back={"grey"} cart_number={1000} symbol={"$"} card_growth={"15"} prefix={"-"}/>
        <DataCard card_title={"Conversion"} cart_number={10} symbol={"%"} card_growth={20} prefix={"+"} back={"grey"}/>
        <DataCard card_title={"Visits"} cart_number={4000} symbol={"%"} card_growth={20} prefix={"+"} back={"gold"}/>
       </section>
       <section className="mt-10 mb-10 pb-8 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
        <TrafficChart />
        <OrderStatusChart />
        <div className="col-span-1 md:col-span-2">
          <LPTable />
        </div>
       </section>
    </div>
  )
}

export default DashLayout