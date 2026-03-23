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
import { Boxes, ChevronDown, CircleAlert, ClipboardClock, CreditCardIcon, LayoutDashboard, Package, PackageCheck, PanelsTopLeft, Plus, Settings, ShoppingBasket, SquareX, Store, User2, UserRound, Users, Webhook } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useLangProvider } from "@/lib/context/lang-provider"
import { TeamSwitcher } from "./team-switcher"

export function CompanySidebar() {
  const Path = usePathname()
  const {Language} = useLangProvider()
  const [InPath,SetinPath] = useState(Path)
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
          <SidebarGroupLabel>{Language?.Companysidebar?.favorite?.part_name}</SidebarGroupLabel>
          <SidebarGroupContent className={"pt-3"}>
            <SidebarMenu className={"space-y-2 pl-4"}>
              <SidebarMenuButton asChild  className={cn(InPath === "/orders" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                  <Link href={"/"} >
                      <LayoutDashboard />
                      <span>{Language?.Companysidebar?.favorite?.dashboard}</span>
                  </Link>
              </SidebarMenuButton>
            </SidebarMenu>
          </SidebarGroupContent>
  
        </SidebarGroup>
         {/* end groupe 1 */}

         {/* groupe 2*/}
          <Collapsible defaultOpen className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger>
                  {Language?.Companysidebar?.Management?.part_name}
                  <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu className={"pl-4"}>
                    {/* 1 */}
                    <SidebarMenuButton asChild className={cn(InPath === "/orders" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={"/"}>
                            <Users />
                            <span>{Language?.Companysidebar?.Management?.team_Members}</span>
                        </Link>
                    </SidebarMenuButton>
                      {/* 2 */}
                      <SidebarMenuButton asChild className={cn(InPath === "/orders" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={"/"}>
                            <PackageCheck />
                            <span>{Language?.Companysidebar?.Management?.Products}</span>
                        </Link>
                    </SidebarMenuButton>
                    {/* 3 */}
                      <SidebarMenuButton asChild className={cn(InPath === "/orders" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={"/"}>
                            <PanelsTopLeft />
                            <span>{Language?.Companysidebar?.Management?.stores}</span>
                        </Link>
                    </SidebarMenuButton>
                    {/* 4 */}
                     <SidebarMenuButton asChild  className={cn(InPath === "/stores" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={"/"}>
                            <UserRound />
                            <span>{Language?.Companysidebar?.Management?.customers}</span>
                        </Link>
                    </SidebarMenuButton>
                    {/* 5 */}
                      <SidebarMenuButton asChild className={cn(InPath === "/orders" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={"/"}>
                            <CreditCardIcon />
                            <span>{Language?.Companysidebar?.Management?.billing}</span>
                        </Link>
                    </SidebarMenuButton>
                     <SidebarMenuButton asChild className={cn(InPath === "/orders" && "bg-neutral-500/10 dark:bg-neutral-500/50")}>
                        <Link href={"/"}>
                            <Settings />
                            <span>{Language?.Companysidebar?.Management?.setting}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
          {/* end groupe 2 */}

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