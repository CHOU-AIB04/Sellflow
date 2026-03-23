import React from 'react'
import { Label } from '@/components/ui/label'
import IntegrationCard from '@/components/intergration/IntegrationCard'


const page = () => {
  return (
    <div className='w-[95%] m-auto h-auto pt-5 pb-5'>
      <Label className='text-3xl'>Integrations Page</Label>
      <nav className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-6'>
        <IntegrationCard image={"/whatsapp.svg"} title={"Whatsapp"} description={"Whatsapp Gives you the ability to communicate with your customers in real-time, send automated messages so you can stay connected and provide excellent service."} icon_color={"text-green-500"}/>
        <IntegrationCard image={"/excel.svg"} title={"Excel"} description={"Excel Gives you the ability to manage and analyze your data in a structured way, making it easier to make informed decisions and improve your business operations."} icon_color={"text-green-500"}/>
        <IntegrationCard image={"/webhook.svg"} title={"Webhook"} description={"Webhook Gives you the ability to receive real-time notifications when specific events occur in your application, allowing you to integrate with other services seamlessly."} icon_color={"text-yellow-600"}/>
        <IntegrationCard image={"/send_it.png"} title={"Send It"} description={"Send It Gives you the ability to manage your deliveries and shipments, providing you with real-time tracking information and ensuring that your customers receive their orders on time."} icon_color={"text-[#4F6EB1]"}/>
      </nav>
    </div>
  )
}

export default page