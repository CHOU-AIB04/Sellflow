import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { CldImage } from "next-cloudinary"
import { Upload } from "lucide-react"

export default function CarouselImages() {
  return (
    <Carousel className="w-full">
      <CarouselContent className="">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="basis-1/4">
            <div className="p-1">
              <Card className={"p-0 shadow-none border-none bg-transparent h-23 md:h-32"}>
                <CardContent className="flex items-center justify-center px-1">
                  <CldImage width="200" height="400" src="Gemini_Generated_Image_p4ei8sp4ei8sp4ei_fxnzal" alt="User avatar" className="rounded-lg w-full h-full" />
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
        <CarouselItem className="basis-1/4">
            <div className="p-1">
              <Card className={"p-0"}>
                <CardContent className="flex items-center h-17 md:h-32 justify-center px-1">
                    <Upload />
                </CardContent>
                </Card>
            </div>
        </CarouselItem>
                
      </CarouselContent>
      {/* <CarouselPrevious />
      <CarouselNext /> */}
    </Carousel>
  )
}
