import Navbar from "@/components/Navbar"
import { useEffect, useState } from "react"
import { SelectedPage } from "@/shared/types"
import HomeSection from "@/components/HomeSection";
import BenefitsSection from "@/components/BenefitsSection";
import OurClassesSection from "@/components/OurClassesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "./components/Footer";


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
    <div className='bg-[#F8F4EB] app'>
      <Navbar 
      isTopOfPage={isTopOfPage} 
      selectedPage={selectedPage}
      setSelectedPage={setSelectedPage}
      />

      <HomeSection setSelectedPage={setSelectedPage} />
      <BenefitsSection setSelectedPage={setSelectedPage} />
      <OurClassesSection setSelectedPage={setSelectedPage} />
      <ContactSection setSelectedPage={setSelectedPage} />
      <Footer/>
    </div>
  )
}

export default App