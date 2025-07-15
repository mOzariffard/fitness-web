import Htext from '@/shared/Htext';
import { SelectedPage } from '@/shared/types'
import { motion } from 'framer-motion';
type Props = {

    setSelectedPage: (value: SelectedPage)=> void;
}

const OurClassesSection = ({setSelectedPage}: Props) => {
  return (
    <section id='ourclasses' className='w-full bg-primary-100 py-40'>
        <motion.div
        onViewportEnter={()=> setSelectedPage(SelectedPage.OurClasses)}
        id={`#${SelectedPage.OurClasses}`}
        >
            <motion.div className='mx-auto w-5/6'
            initial="hidden"
            whileInView="visible"
            viewport={{once: true, amount: 0.5}}
            transition={{duration: 1}}
            variants={{
                hidden:{opacity:0, x:-50},
                visible:{opacity:1 , x:0}
            }}
            >
                <div className='md:w-3/5'>
                    <Htext> OUR CLASSES </Htext>
                    <p className='py-5'>
                        Explore classes tailored to your fitness goals, guided by expert instructors and a supportive community. 
                        Join us and start your journey today!
                    </p>
                </div>
            </motion.div>
            {/* ---- SIDE SCROLLER ---- */}
            <div></div>
        </motion.div>
        </section>
  )
}

export default OurClassesSection