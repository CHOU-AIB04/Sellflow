import React from 'react'
import LangSwitcher from './LangSwitcher'
import ThemeSwitcher from './ThemeSwitcher'
import User from './User'

const TopBanner = () => {
  return (
     <div className="w-full h-12 border-b border-neutral-800/80 dark:border-neutral-200/20 bg-white dark:bg-[#333333] fixed z-40 top-0 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] items-center gap-4">
        <div className="col-span-1 md:col-span-3 pl-10 md:pl-28 text-[12px] md:text-[16px]">
            Dashboard / Default
        </div>
       <div className="col-span-1 md:col-span-2 flex items-center gap-4">
            <LangSwitcher />
            <ThemeSwitcher />
            <User />
        </div>
    </div>
  )
}

export default TopBanner