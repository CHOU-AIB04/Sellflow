"use client"
import { ProductFaq } from '@/components/product/ProductFaq'
import CarouselImages from '@/components/product/Carousel'
import { InputPrice } from '@/components/product/InputPrice'
import VariantPicSwitcher from '@/components/product/VariantPicSwitcher'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
// import { cld } from '@/lib/Cloudinary'
import { AdvancedImage } from '@cloudinary/react'
import { Reorder } from 'framer-motion'
import { Grid2X2, Slash, Trash } from 'lucide-react'
import { CldImage } from 'next-cloudinary'
import React, { useState } from 'react'

const page = () => {
  const [items, setItems] = useState(["Variant 1", "Variant 2", "Variant 3"])
  return (
    <section className='px-2 py-5 md:px-20 xl:px-20'>
      <nav className='grid grid-cols-1 lg:grid-cols-2 gap-2.5 relative'>
        <div className='flex flex-col gap-2 self-start lg:sticky top-20 bottom-7'>
          <div className='w-full h-75 md:h-125 rounded-2xl'>
              <CldImage width="400" height="400" src="Gemini_Generated_Image_p4ei8sp4ei8sp4ei_fxnzal" alt="User avatar" className="rounded-lg w-full h-full" />
          </div>
          <div>
            <CarouselImages />
          </div>
        </div>
        <div className='h-auto pb-8 w-full px-1 md:px-5 flex flex-col gap-6'>
            <Label className='text-lg font-bold'>Product Details</Label>
            <div className='flex flex-col gap-1'>
              <p className='text-neutral-500 italic'>Product Title</p>
              <Input placeholder='Product Title' className='w-full h-12' value='Coca-Cola'  />
            </div>
            <div className='flex flex-col gap-1'>
              <p className='text-neutral-500 italic'>Description</p>
              <Textarea placeholder='Product Description' className='w-full h-24 max-h-60' value='Refreshing and delicious!' />
            </div>
            {/* <div className='flex flex-col gap-1'>
              <p className='text-neutral-500 italic'>Price</p>
              <div className='flex items-center justify-center gap-2.5 mt-3'>
                <InputPrice value={"200"} title="Price" type={"price"} />
                <div className='flex justify-center items-center self-end pb-2'>
                  <Slash className='text-neutral-600/50'/>
                </div>
                <InputPrice value={"250"} title="Compare Price" type={"Compare Price"} />
              </div>
            </div> */}
            <div className='flex flex-col gap-1'>
              <p className='text-neutral-500 italic'>Variants</p>
               
               <Reorder.Group axis="y" values={items} onReorder={setItems} className='flex flex-col gap-2'>
              {items.map((item) => (
                <Reorder.Item key={item} value={item} className="cursor-pointer">
                  <div className='gl p-2 flex items-center gap-2' >
                    <Grid2X2  size={25} className='text-neutral-400'/>
                    <div className='flex gap-0.5 w-30'>
                      <CldImage width="40" height="40" src="Gemini_Generated_Image_p4ei8sp4ei8sp4ei_fxnzal" alt="User avatar" className="rounded-lg w-10 h-10" />
                      <VariantPicSwitcher />
                    </div>
                    <Input placeholder='Variant Name' className='w-full h-10' value={item}  />
                    <Input placeholder='Quantity' className='w-50 h-10' value={200} type="number"  />
                    <Input placeholder='Quantity' className='w-25 h-10' value={3} type="number"  />
                    <Trash className='text-red-500 cursor-pointer font-bold' />
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
            </div>
            <div>
              <p className='text-neutral-500 italic'>Faq</p>
              <ProductFaq />
            </div>
            <div>
              <button className='h-11 rounded-xl shadow shadow-amber-400 cursor-pointer transition-all duration-500 hover:scale-105 w-37 grey font-bold text-black'>Save Product</button>
            </div>
        </div>
      </nav>
    </section>
  )
}

export default page