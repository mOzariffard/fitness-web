import { SelectedPage } from '@/shared/types'
import useMediaQuery from '@/hooks/useMediaQuery'
import ActionButton from '@/shared/ActionButton'
import AnchorLink from 'react-anchor-link-smooth-scroll';
import { useState } from 'react';
import { motion } from 'framer-motion';


type Props = {
    setSelectedPage: (value: SelectedPage)=> void;
}

function HomeSection({ setSelectedPage }: Props) {
    const[isHovered, setIsHovered]=useState<boolean>(false);

    const isAboveMediumScreen=useMediaQuery("(min-width: 1060px)");
    
    return (
    <section id='home' className='gap-16 bg-[#F8F4EB] py-10 md:h-full md:pb-0'>
        
        {/* ---- IMAGE & MAIN HEADER ---- */}
        <motion.div  
        className='md:flex justify-center items-center mx-auto w-5/6 md:h-5/6'
        onViewportEnter={()=> setSelectedPage(SelectedPage.Home)}
        >

        {/* ---- MAIN HEADER ---- */}
        <div className='z-10 mt-32 md:basis-3/5'>
            {/* --- HEADING ---- */}
            <motion.div 
            className='md:-mt-20'
            initial="hidden"
            whileInView="visible"
            viewport={{once:true, amount: 0.5}}
            transition={{duration: 1}}
            variants={{
                hidden:{opacity:0 , x:-50},
                visible:{opacity:1, x:0 }
            }}
            >
                <div className='relative'>
                    <div className='before:absolute before:-top-20 before:-left-20 before:z-[-1] md:before:content-[url(`${import.meta.env.BASE_URL}/images/EvolveText.png`)]'>
                        <img src={`${import.meta.env.BASE_URL}/images/HomePageText.png`} alt="HomePag text" />
                    </div>
                </div>

                <p className='mt-8 text-sm md:text-start'>
                    Unrivaled Gym. Unmatched Training. 
                    World Class Studios. Get fit, stay healthy, 
                    and achieve your goals with us. Join now and 
                    take the first step towards a better you.
                </p>       
            </motion.div>

            {/* ---- ACTION BUTTON ---- */}
            <motion.div className='mt-9 flex items-center gap-9 md:justify-start '
            initial="hidden"
            whileInView="visible"
            viewport={{once:true, amount: 0.5}}
            transition={{delay:0.3 , duration: 1}}
            variants={{
                hidden:{opacity:0 , x:-50},
                visible:{opacity:1, x:0}
            }}
            >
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
            </motion.div>

        </div>

        {/* ---- IMAGE ---- */}
        <div className='flex basics-3/5 justify-center md:z-10 md:ml-50 md:mt-20 md:justify-items-end'>
            <img src={`${import.meta.env.BASE_URL}/images/HomePageGraphic.png`} alt="Home page Graphic" />
        </div>
        </motion.div>

        {/* ---- SPONSORS ---- */}
        {isAboveMediumScreen && (
            <div className='h-[150px] w-full bg-primary-100 py-10'>
                <div className='mx-auto w-5/6'>
                    <div className='flex justify-between items-center gap-6'>
                        <img src={`${import.meta.env.BASE_URL}/images/SponsorRedBull.png`} alt="Red Bull"/>
                        <img src={`${import.meta.env.BASE_URL}/images/SponsorForbes.png`} alt="Forbes"/>
                        <img src={`${import.meta.env.BASE_URL}/images/SponsorFortune.png`} alt="Fortune"/>
                    </div>
                </div>
            </div>
        )}
    </section>
  )
}

export default HomeSection