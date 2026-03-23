import React from 'react'
import Image from 'next/image'
import { CircleCheck } from 'lucide-react'
const IntegrationCard = ({ image, title, description,icon_color }) => {
  return (
    <div className='rounded-xl border-2 dark:border-neutral-700 border-neutral-700/30 h-auto p-7 text-white font-bold text-[11px] flex flex-col gap-7 cursor-pointer'>
        <div className='flex justify-between items-center'>
            <Image src={image} alt={`${title} Logo`} width={50} height={50} className={"inline-block mr-2"}/>
            <button className={"h-12 w-40 rounded-xl border-2 dark:border-neutral-700 border-neutral-700/30 dark:text-white text-black text-[16px] cursor-pointer"}>Connect</button>
        </div>
        <div className='flex flex-col gap-3'>
            <div className='flex items-center gap-2'>
              <h2 className='text-xl dark:text-white text-neutral-800/90 '> {title} </h2>
              <CircleCheck className={`font-extrabold ${icon_color}`}/>
            </div>
            <p className='text-[13px] dark:text-white text-neutral-800/90 leading-relaxed'>
              {description}
            </p>
        </div>
    </div>
  )
}

export default IntegrationCard