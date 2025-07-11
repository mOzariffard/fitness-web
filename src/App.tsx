import Navbar from "@/components/Navbar"
import { useEffect, useState } from "react"
import { SelectedPage } from "@/shared/types"


const App = () => {
  const[selectedPage, setSelectedPage]=useState<SelectedPage>(SelectedPage.Home);
  const [isTopOfPage, setTopOfPage]=useState<boolean>(true);

  useEffect(()=>{
    const hanndleScroll= ()=>{
      if(window.scrollY === 0){
        setTopOfPage(true);
        setSelectedPage(SelectedPage.Home);
      } 
      if(window.scrollY !== 0) setTopOfPage(false);
    }

    window.addEventListener("scroll", hanndleScroll);

    return ()=> window.removeEventListener("scroll", hanndleScroll);
  },[]);


  return (
    <div className='app bg-[#F8F4EB]'>
      <Navbar 
      isTopOfPage={isTopOfPage} 
      selectedPage={selectedPage}
      setSelectedPage={setSelectedPage}
      />
    </div>
  )
}

export default App