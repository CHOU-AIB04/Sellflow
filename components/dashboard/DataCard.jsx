"use client"
import React from 'react'
import CountUp from 'react-countup'

const DataCard = ({back,card_title,cart_number,card_growth,symbol,prefix}) => {
  return (
    <div className={`w-full h-full ${back} rounded-xl shadow shadow-yellow-600 p-3 md:p-4 lg:p-6`}>
        <div className="flex flex-col gap-2">
            <p className="text-[20px] md:text-[25px] text-gray-600 font-bold">{card_title}</p>
            <div className="flex justify-between items-center">
              <h1 className="text-gray-600 font-bold text-xl md:text-2xl"><CountUp duration={2} delay={1} start={0} end={cart_number} prefix={symbol}/></h1>
              <p className="text-gray-700 font-bold text-[25px]"><CountUp start={0} suffix={"%"} duration={2} delay={1} end={card_growth} prefix={prefix}/></p>
            </div>
        </div>
    </div>
  )
}

export default DataCard