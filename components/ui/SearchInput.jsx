import React from 'react'
import { Input } from './input'
import {useRouter } from 'next/navigation'


const SearchInput = ({property,Data,SetState,input_place_holder}) => {
    const router = useRouter()
    const NameFilter = (value) => {
    router.push(`?search=${value}`)
    const newfilter = Data.filter((el) => el[property].toLocaleLowerCase().includes(value.toLocaleLowerCase() ))
    console.log(newfilter)
    SetState(newfilter)
  }
  return (
    <div className='w-87.5 space-y-2'>
          <p>Search</p>
          <Input placeholder={input_place_holder} onChange={(e)=>NameFilter(e.target.value)}/>
    </div>
  )
}

export default SearchInput