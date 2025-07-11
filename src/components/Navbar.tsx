import { useState } from "react"
import { Bars3Icon , XMarkIcon } from "@heroicons/react/16/solid"
import { nav } from "framer-motion/client"
import NavLink from "./NavLink";
import type { SelectedPage } from "@/shared/types";
import useMediaQuery from "@/hooks/useMediaQuery";
import ActionButton from "@/shared/ActionButton";


type Props = {
  selectedPage: SelectedPage; 
  setSelectedPage:(value: SelectedPage)=>void;
}

const Navbar = ({selectedPage , setSelectedPage}: Props) => {
  const isAboveMediumScreen = useMediaQuery("(min-width: 1060px)");
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false);

  return (
    <nav>
  {/* --- HOLE NAV --- */}
  <div className="fixed top-0 left-0 right-0 z-30 py-6">
    {/* --- INNER NAV ---*/}
    <div className="flex items-center justify-between mx-auto w-5/6 max-w-7xl">
      {/* --- LEFT SIDE --- */}
      <div className="flex items-center gap-16">
        <img src="/images/Logo.png" alt="Logo" />
      </div>
      {/* --- RIGHT SIDE --- */}
       {isAboveMediumScreen ? ( <div className="flex items-center">
        <div className="flex items-center gap-8 text-sm">
         
         <NavLink 
            page="Home" 
            selectedPage={selectedPage}
            setSelectedPage={setSelectedPage} 
            />

         <NavLink 
         page="Benefits"  
         selectedPage={selectedPage} 
         setSelectedPage={setSelectedPage}
         />

         <NavLink 
         page="Our Classes" 
         selectedPage={selectedPage} 
         setSelectedPage={setSelectedPage}
         />

         <NavLink 
         page="Contact Us" 
         selectedPage={selectedPage} 
         setSelectedPage={setSelectedPage}
         />

        </div>

        <div className="flex justify-between items-center gap-4 ml-20">
          <p>Sign In</p>
          <ActionButton setSelectedPage={setSelectedPage}> Become a Members </ActionButton>
        </div>

      </div>) : ( 
        //--- MOBILE  NAV SCREEN --- 
            <button 
            className="rounded-full bg-secondary-500 p-2" 
            onClick={()=> setIsMenuToggled(!isMenuToggled)}>

              <Bars3Icon className="h-6 w-6 text-white"/>
            </button>

           )}
    </div>
  </div>
      {/* ----- MOBILE MENU MODAL------ */}
      {/* {!isAboveMediumScreen && isMenuToggled && ()} */}

</nav>
  )
}

export default Navbar