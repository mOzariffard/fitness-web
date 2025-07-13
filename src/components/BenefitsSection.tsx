import CardBenefit from '@/shared/CardBenefit';
import Htext from '@/shared/Htext';
import { SelectedPage } from '@/shared/types'
import { motion } from 'framer-motion';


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
        <div className='md:my-5 md:w-3/5'>
          <Htext>MORE THAN JUST A GYM.</Htext>
          <p className='py-5 text-sm'>
            We provide world class fitness equipment, trainers, and classes to help you achieve your fitness goals. 
            Our state-of-the-art facilities are designed to provide a comfortable and 
            motivating environment for all fitness levels.   
            Join us today and experience the difference!
          </p>
        </div>
        {/* ----BENEFIT SECTION ---- */}
        <div>
          <CardBenefit />
        </div>
      </motion.div>
    </section>
  )
}

export default BenefitsSection