"use client"
import Dots from '@/components/landingpage/Dots'
import { Label } from '@/components/ui/label'
import SearchInput from '@/components/ui/SearchInput'
import { Separator } from '@/components/ui/separator'
import { landgingPages } from '@/Test/LandingPages'
import { EllipsisVertical, ExternalLink, Plus } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'

const page = () => {
  const [SelectedLandingPages, setSelectedLandingPages] = useState(landgingPages)

  return (
    <section className='px-4 xl:px-20 pt-5 flex justify-center items-center'>
      <div className='pb-5 w-full space-y-5'>
        <div className='flex flex-col gap-2'>
          <h1 className='text-2xl font-bold'>Landing Pages</h1>
          <div className='flex items-center justify-between mt-10'>
            <SearchInput SetState={setSelectedLandingPages} Data={landgingPages} input_place_holder={"Landing Page Name"} property={"name"} />
            <button className='w-35 md:w-40 h-9 md:h-12 text-[14px] md:text-[16px] ml-2 md:ml-0 self-end md:self-center rounded-xl gold font-bold flex items-center justify-center gap-1.5 text-black cursor-pointer transition-all duration-300 hover:scale-105 '><Plus /> Add New</button>
          </div>
          <Separator className='my-5' />
        </div>
        {/* <div className='flex justify-center items-center'> */}
          <div className='grid grid-cols-[repeat(auto-fit,minmax(350px,1fr))] gap-5'>
          {
            SelectedLandingPages.length > 0 ? (
                SelectedLandingPages.map((page) => (
              <div key={page.id} className='border h-80 w-full dark:border-neutral-700 border-neutral-700/30 rounded-lg overflow-hidden relative'>
                <Image className='h-60 w-full' src={page.image} width={300} height={240} title={page.name} alt={page.name} />
                <div className='px-2 pt-1 flex flex-col gap-2'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                      <h2 className='text-lg font-bold'>{page.name}</h2>
                      <p className={`w-13 flex justify-center items-center italic h-5 rounded-xl border text-[14px] ${page.status === 'public' ? 'bg-green-500/50 border-green-500' : 'bg-blue-500/50 border-blue-500'}`}>{page.status}</p>
                    </div>
                    <Dots status={page.status}/>
                  </div>
                  <div className='flex items-center justify-between'>
                    <p className='text-[14px] dark:text-gray-200/70 text-neutral-700 font-bold'>{page.createdAt}</p>
                    <a href={page.link} target="_blank" className=''><ExternalLink /></a>
                  </div>
                </div>
              </div>
            ))
            ) : <p className='text-center'>No Landing Pages Found</p>
          }
        </div>
        {/* </div> */}
      </div>
    </section>
  )
}

export default page