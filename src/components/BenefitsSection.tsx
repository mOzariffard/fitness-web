import CardBenefit from '@/shared/CardBenefit';
import Htext from '@/shared/Htext';
import { SelectedPage } from '@/shared/types'
import { motion } from 'framer-motion';
import ActionButton from '@/shared/ActionButton';


type Props = {

    setSelectedPage: (value: SelectedPage)=> void;
}

const BenefitsSection = ({setSelectedPage}: Props) => {
  return (
    <section id='benefits' className='mx-auto min-h-full  w-5/6 my-32  py-10'>
      {/* --- USE THE FOR STYLING THE NAVBAR ---- */}
      <motion.div 
      onViewportEnter={()=> setSelectedPage(SelectedPage.Benefits)}
      >
        {/* ----HEADER SECTION ---- */}
        <motion.div 
        className='md:my-5 md:w-3/5'
        initial="hidden"
        whileInView="visible"
        viewport={{once:true, amount: 0.5}}
        transition={{duration: 1}}
        variants={{
          hidden:{opacity: 0 , y:-50},
          visible:{opacity: 1 , y:0}
        }}
        >
          <Htext>MORE THAN JUST A GYM.</Htext>
          <p className='py-5 text-sm'>
            We provide world class fitness equipment, trainers, and classes to help you achieve your fitness goals. 
            Our state-of-the-art facilities are designed to provide a comfortable and 
            motivating environment for all fitness levels.   
            Join us today and experience the difference!
          </p>
        </motion.div>
        {/* ----BENEFIT SECTION ---- */}
        <div>
          {/* ---CARD BOX BENEFITS ---- */}
          <CardBenefit 
          setSelectedPage={setSelectedPage} 
                    />
        </div>

         {/* ---- GRAPHIC AND DESCRIPTION ---- */}
         <div className='mt-16 md:justify-between md:items-center md:gap-20 md:flex md:mt-20'>
          {/* ---- GRAPHIC ---- */}
          <motion.img  
          src={`${import.meta.env.BASE_URL}/images/BenefitsPageGraphic.png`} alt="Benefit-Graphic" className='mx-auto'
          initial="hidden"
          whileInView="visible"
          viewport={{once:true, amount: 0.5}}
          transition={{delay: 0.3 , duration: 1}}
          variants={{
            hidden: {opacity: 0, x: -50},
            visible: {opacity: 1, x:0, 
            }
          }}
          />

          {/* ---- DESCRIPTIONS ---- */}
          <div>
            {/* TITLE */}
            <div className='relative'>
              <div className='before:absolute before:-top-20 before:-left-20 before:z-[1] before:content-[url(`${import.meta.env.BASE_URL}/images/AbstractWaves.png`)]'>
              <div>
                <Htext >
                  MILLIONS OF HAPPY MEMBERS GETTING{" "} <span className='text-[#FFA6A3]' >FIT</span> .
                </Htext>
              </div>
              </div>
            </div>

            {/* ---- DISCRIPT ----*/}
            <div className='mt-5'>
              <p className='my-5 text-[#5E0000]'>
              Nascetur aenean massa auctor tincidunt. Iaculis potenti amet
                egestas ultrices consectetur adipiscing ultricies enim. Pulvinar
                fames vitae vitae quis. Quis amet vulputate tincidunt at in
                nulla nec. Consequat sed facilisis dui sit egestas ultrices
                tellus. Ullamcorper arcu id pretium sapien proin integer nisl.
                Felis orci diam odio.
              </p>

              <p className='mb-5 text-[#5E0000]'>
              Fringilla a sed at suspendisse ut enim volutpat. Rhoncus vel est
                tellus quam porttitor. Mauris velit euismod elementum arcu neque
                facilisi. Amet semper tortor facilisis metus nibh. Rhoncus sit
                enim mattis odio in risus nunc.
              </p>
            </div>

            {/* ----BUTTON ---- */}
            <div className='relative mt-16'>
              <div className='before:absolute before:-bottom-20 before:right-40 before:z-[1] before:content-[url(`${import.meta.env.BASE_URL}images/Sparkles.png`)]'>
              <ActionButton setSelectedPage={setSelectedPage}> 
                Join Now
              </ActionButton>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  )
}

export default BenefitsSection