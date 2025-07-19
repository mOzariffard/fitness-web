import { useState } from "react"
import { Bars3Icon , XMarkIcon } from "@heroicons/react/16/solid"
import NavLink from "./NavLink";
import type { SelectedPage } from "@/shared/types";
import useMediaQuery from "@/hooks/useMediaQuery";
import ActionButton from "@/shared/ActionButton";


type Props = {
  isTopOfPage: boolean;
  selectedPage: SelectedPage; 
  setSelectedPage:(value: SelectedPage)=>void;
}

const Navbar = ({isTopOfPage ,selectedPage , setSelectedPage}: Props) => {
  
  const isAboveMediumScreen = useMediaQuery("(min-width: 1060px)");
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false);
  const navbarBackground = isTopOfPage ? "" : "bg-primary-100 drop-shadow";
  
  return (
    <nav>
  {/* --- HOLE NAV --- */}
  <div className={`${navbarBackground} fixed top-0 left-0 right-0 z-30 py-6`}>
    {/* --- INNER NAV ---*/}
    <div className="flex items-center justify-between mx-auto w-5/6 max-w-7xl">
      {/* --- LEFT SIDE --- */}
      <div className="flex items-center gap-16">
        <img src={`${import.meta.env.BASE_URL}/images/Logo.png`} alt="Logo" />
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
      {!isAboveMediumScreen && isMenuToggled && (
        <div className="fixed right-0 bottom-0 z-40 w-full h-full bg-primary-100 drop-shadow-xl">
          {/* ---- CLOSE ICON ---- */}
          <div className="flex justify-between p-12">
            <div className="flex items-end justify-baseline ">
              <img src="/images/Logo.png" alt="Logo" />
            </div>
            <button onClick={()=> setIsMenuToggled(!isMenuToggled)}>
              <XMarkIcon className="h-7 w-7 text-gray-400" />
            </button>
          </div>
          
          {/* ---- MENU ITEM ---- */}
          <div className="flex flex-col gap-10 justify-center items-center text-2xl">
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

        </div>
      )}

</nav>
  )
}

export default Navbar