"use client" 
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent
} from "@/components/ui/collapsible"
// Correct way to get your icons
import { Boxes, ChevronDown, CircleAlert, CircleCheckBig, ClipboardClock, LayoutDashboard, Package, PackageCheck, PanelsTopLeft, Plus, Settings, ShoppingBasket, SquareX, Store, Truck, User2, UserRound, Users, Webhook } from "lucide-react"
import Link from "next/link"
import {useEffect, useState } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useLangProvider } from "@/lib/context/lang-provider"
import { TeamSwitcher } from "./team-switcher"

export function AppSidebar() {
  const Path = usePathname()
  const params = new URLSearchParams(window.location.search);
  const {Language} = useLangProvider()
  const [Status,SetStatus] = useState(params.get("status"))
  const [InPath,SetinPath] = useState(Path.split("/")[3] || "")
  console.log(Status)
  console.log(InPath)
  useEffect(()=>{
    SetinPath(Path.split("/")[3])
    SetStatus(params.get("status"))
  },[Path])
  const [Links,SetLink] = useState([
  {
    name:"Products",
    url:"/products",
    icon: Package
  }
])
  return (
     <Sidebar>
      {/* HEADER CONTENT */}
      <SidebarHeader className={"p-2"}>
        {/* {!isDark ? (<Image src="/logo_black.png"  alt="logo_black" width={90}  height={50}/>) : (<Image src="/logo_white.png" alt="logo_white" width={90}  height={50}/>) } */}
      <Image src="/logo_black.png" className="hidden dark:block" alt="logo_black" width={60} height={40} priority />
      <Image src="/logo_white.png" className="block dark:hidden" alt="logo_white" width={60} height={40} priority />
     
       <TeamSwitcher teams={[{name:"chouaib", plan:"pro", logo: UserRound}]} />
      </SidebarHeader>
      {/* END FOOTER */}
      <SidebarContent>
        {/* groupe 1 */}
        <SidebarGroup>
          <SidebarGroupLabel>{Language?.sidebar?.favorite?.part_name}</SidebarGroupLabel>
          <SidebarGroupContent className={"pt-3"}>
            <SidebarMenu className={"space-y-2 pl-4"}>
              <SidebarMenuButton asChild  className={cn(InPath === "" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                  <Link href={`/store/${Path.split("/")[2]}`} >
                      <LayoutDashboard />
                      <span>{Language?.sidebar?.favorite?.dashboard}</span>
                  </Link>
              </SidebarMenuButton>
              <SidebarMenuButton asChild className={cn(InPath === "orders" && !Status && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                  <Link href={`/store/${Path.split("/")[2]}/orders`}>
                      <ShoppingBasket />
                      <span>{Language?.sidebar?.favorite?.all_orders}</span>
                  </Link>
              </SidebarMenuButton>
            </SidebarMenu>
          </SidebarGroupContent>
  
        </SidebarGroup>
         {/* end groupe 1 */}

         {/* groupe  2*/}
          <Collapsible defaultOpen className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger>
                  {Language?.sidebar?.dashboard?.part_name}
                  <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu className={"pl-4"}>
                    {/* 1 */}
                    <SidebarMenuButton asChild >
                        <Link href={`/store/${Path.split("/")[2]}/orders`}>
                            <Boxes />
                            <span>{Language?.sidebar?.dashboard?.orders}</span>
                        </Link>
                    </SidebarMenuButton>
                    <div className="pl-5">
                      {/* 1.1 */}
                      <SidebarMenuButton asChild className={cn(Status === "pending" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={`/store/${Path.split("/")[2]}/orders?status=pending`} onClick={()=> SetStatus("pending")}>
                            <ClipboardClock />
                            <span>{Language?.sidebar?.dashboard?.Pending}</span>
                        </Link>
                    </SidebarMenuButton>
                    {/* 1.2 */}
                      <SidebarMenuButton asChild className={cn(Status === "delivered" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={`/store/${Path.split("/")[2]}/orders?status=delivered`} onClick={()=> SetStatus("delivered")}>
                            <PackageCheck />
                            <span>{Language?.sidebar?.dashboard?.Delivered}</span>
                        </Link>
                    </SidebarMenuButton>
                    {/* 1.3 */}
                      <SidebarMenuButton asChild className={cn(Status === "confirmed" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={`/store/${Path.split("/")[2]}/orders?status=confirmed`} onClick={()=> SetStatus("confirmed")}>
                            <CircleCheckBig />
                            <span>{Language?.sidebar?.dashboard?.Confirmed}</span>
                        </Link>
                    </SidebarMenuButton>
                    {/* 1.4 */}
                     <SidebarMenuButton asChild className={cn(Status === "shipped" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={`/store/${Path.split("/")[2]}/orders?status=shipped`} onClick={()=> SetStatus("shipped")}>
                            <Truck />
                            <span>{Language?.sidebar?.dashboard?.Shipped}</span>
                        </Link>
                    </SidebarMenuButton>
                    {/* 1.5 */}
                     <SidebarMenuButton asChild className={cn(Status === "canceled" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={`/store/${Path.split("/")[2]}/orders?status=canceled`} onClick={()=> SetStatus("canceled")}>
                            <SquareX />
                            <span>{Language?.sidebar?.dashboard?.Canceled}</span>
                        </Link>
                    </SidebarMenuButton>
                    </div>
                    {/* 5 */}
                      <SidebarMenuButton asChild  className={cn("mt-5", InPath === "landing-pages" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={`/store/${Path.split("/")[2]}/landing-pages`}>
                           <PanelsTopLeft />
                            <span>{Language?.sidebar?.Management?.landing_pages}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
         {/* end groupe 2 */}

         {/* groupe 3*/}
          <Collapsible defaultOpen className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger>
                  {Language?.sidebar?.Management?.part_name}
                  <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu className={"pl-4"}>
                    {/* 1 */}
                      <SidebarMenuButton asChild className={cn(InPath === "product" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={`/store/${Path.split("/")[2]}/product`}>
                            <PackageCheck />
                            <span>{Language?.sidebar?.Management?.Products}</span>
                        </Link>
                    </SidebarMenuButton>
                    {/* 2 */}
                      <SidebarMenuButton asChild className={cn(InPath === "integrations" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={`/store/${Path.split("/")[2]}/integrations`}>
                            <Webhook />
                            <span>{Language?.sidebar?.Management?.integration}</span>
                        </Link>
                    </SidebarMenuButton>
                    {/* 3 */}
                      <SidebarMenuButton asChild  className={cn(InPath === "customers" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={`/store/${Path.split("/")[2]}/customers`}>
                            <UserRound />
                            <span>{Language?.sidebar?.Management?.customers}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
          {/* end groupe 3 */}
        <SidebarGroup />
      </SidebarContent>
      {/* footer menu */}
      <SidebarFooter>
        <div className="h-40 w-full p-2">
          <div className="w-full h-full grey rounded-md flex flex-col gap-2 py-1 px-4">
            <div className="grid grid-cols-4">
              <h1 className="col-span-2 font-bold text-neutral-800 text-[14px]">Plans :</h1> 
              <p className="col-span-2 text-neutral-800 italic">Starter</p>
            </div>
            <div className="grid grid-cols-4">
              <h1 className="col-span-2 font-bold text-neutral-800 text-[14px]">Price :</h1> 
              <p className="col-span-2 text-neutral-800 italic">29$</p>
            </div>
            {/* <div className="grid grid-cols-4">
              <h1 className="col-span-2 font-bold text-neutral-800 text-[14px]">Theme Gen :</h1> 
              <p className="col-span-2 text-neutral-800 italic">10</p>
            </div> */}
            <div className="grid grid-cols-4">
              <h1 className="col-span-2 font-bold text-neutral-800 text-[14px]">Next Billing :</h1> 
              <p className="col-span-2 text-neutral-800 italic">20-12-2026</p>
            </div>
            <Link href={"/"} className="w-full h-10 gold rounded-md flex justify-center items-center font-bold text-neutral-700 shadow-yellow-500 shadow">Upgrade</Link>
          </div>
        </div>
      </SidebarFooter>
      {/* END FOOTER */}
    </Sidebar>
  )
}