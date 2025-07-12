import { SelectedPage } from '@/shared/types'
import useMediaQuery from '@/hooks/useMediaQuery'
import ActionButton from '@/shared/ActionButton'
import AnchorLink from 'react-anchor-link-smooth-scroll';
import { useState } from 'react';


type Props = {
    setSelectedPage: (value: SelectedPage)=> void;
}

function HomeSection({ setSelectedPage }: Props) {
    const[isHovered, setIsHovered]=useState<boolean>(false);

    const isAboveMediumScreen=useMediaQuery("(min-width: 1060px)");
    
    return (
    <section id='home' className='gap-16 bg-[#F8F4EB] py-10 md:h-full md:pb-0'>
        
        {/* ---- IMAGE & MAIN HEADER ---- */}
        <div className='md:flex justify-center items-center mx-auto w-5/6 md:h-5/6'>

        {/* ---- MAIN HEADER ---- */}
        <div className='z-10 mt-32 md:basis-3/5'>
            {/* --- HEADING ---- */}
            <div className='md:-mt-20'>
                <div className='relative'>
                    <div className='before:absolute before:-top-20 before:-left-20 before:z-[-1] md:before:content-[url(/images/EvolveText.png)]'>
                        <img src="/images/HomePageText.png" alt="HomePag text" />
                    </div>
                </div>

                <p className='mt-8 text-sm md:text-start'>
                    Unrivaled Gym. Unmatched Training. 
                    World Class Studios. Get fit, stay healthy, 
                    and achieve your goals with us. Join now and 
                    take the first step towards a better you.
                </p>       
            </div>

            {/* ---- ACTION BUTTON ---- */}
            <div className='mt-9 flex items-center gap-9 md:justify-start '>
                <ActionButton setSelectedPage={setSelectedPage}>
                    Join Now
                </ActionButton>

                <AnchorLink className={`text-sm font-bold underline transition duration-300 ${isHovered ? "hover: text-secondary-500" : "text-primary-500"}`} 
                onMouseEnter={()=>setIsHovered(true)}
                onMouseLeave={()=>setIsHovered(false)}
                onClick={()=> setSelectedPage(SelectedPage.ContactUs)}
                href={`#${SelectedPage.ContactUs}`}
                >
                    <h2 className='text-[17px] font-semibold'>
                      Learn More  
                    </h2>
                </AnchorLink>
            </div>

        </div>

        {/* ---- IMAGE ---- */}
        <div className='flex basics-3/5 justify-center md:z-10 md:ml-50 md:mt-20 md:justify-items-end'>
            <img src="/images/HomePageGraphic.png" alt="Home page Graphic" />
        </div>
        </div>

        {/* ---- SPONSORS ---- */}
        {isAboveMediumScreen && (
            <div className='h-[150px] w-full bg-primary-100 py-10'>
                <div className='mx-auto w-5/6'>
                    <div className='flex w-3/5 justify-between items-center gap-6'>
                        <img src="/images/SponsorRedBull.png" alt="Red Bull"/>
                        <img src="/images/SponsorForbes.png" alt="Forbes"/>
                        <img src="/images/SponsorFortune.png" alt="Fortune"/>
                    </div>
                </div>
            </div>
        )}
    </section>
  )
}

export default HomeSection