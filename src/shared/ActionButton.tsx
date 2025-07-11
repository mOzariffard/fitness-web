import React, { useState } from 'react'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { SelectedPage } from './types'


type Props = {
    children:React.ReactNode,
    setSelectedPage:(value: SelectedPage)=> void
}

function ActionButton({children, setSelectedPage}: Props) {
  const [isHovered, setIsHovered] =useState(false);
    return (
    <AnchorLink
    className={`rounded-md px-10 py-2 transition duration-500 ${isHovered ? "bg-[#FF6B66] text-white" : "bg-secondary-500 text-[#5E0000]"}`}
    onMouseEnter={()=>setIsHovered(true)}
    onMouseLeave={()=>setIsHovered(false)}
    onClick={()=> setSelectedPage(SelectedPage.ContactUs)}
    href={`#${SelectedPage.ContactUs}`}
    >
        {children}
    </AnchorLink>
  )
}

export default ActionButton