import Htext from '@/shared/Htext';
import { SelectedPage } from '@/shared/types';
import type { ClassType } from '@/shared/types';
import { motion } from 'framer-motion';
import Class from './Class';

const classes : Array<ClassType>=[
    {
        name: "Weight Training Classes",
        description: 'weight training classes are designed to help you build strength, increase muscle mass, and improve overall fitness. Our expert trainers will guide you through effective workouts tailored to your goals.',
        image: `${import.meta.env.BASE_URL}/images/image1.png`,
    },
    
    {
        name: "Yoga Classes",
        description: 'yoga classes offer a holistic approach to fitness, combining physical postures, breathing exercises, and meditation to enhance flexibility, strength, and mental well-being. Join us to find balance and tranquility.',
        image: `${import.meta.env.BASE_URL}/images/image2.png`,
    },
    
    {
        name: "Ab Core Classes",
        description: 'Strengthen your core and improve stability with our focused Ab training sessions, perfect for all fitness levels.',
        image: `${import.meta.env.BASE_URL}/images/image3.png`,
    },
    {
        name: "Adventure Classes",
        description: 'Experience the thrill of adventure with our outdoor classes, designed to challenge and inspire.',
        image:`${import.meta.env.BASE_URL}/images/image4.png`,
    },
    {
        name: "Fitness Classes",
        description: 'Join our dynamic fitness classes to boost your energy, improve endurance, and achieve your health goals.',
        image:`${import.meta.env.BASE_URL}/images/image5.png`,
    },
    {
        name: "Training Classes",
        description: 'Get personalized training in our specialized classes, tailored to help you reach your fitness aspirations.',
        image:`${import.meta.env.BASE_URL}/images/image6.png`,
    }
];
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
            <div className='mt-10 h-[350px] w-full overflow-x-auto overflow-y-hidden'>
                <ul className='w-[2800px] whitespace-nowrap'>
                    {classes.map((item: ClassType , index)=>(
                        <Class 
                        key={`${item.name}-${index}`}
                        name={item.name}
                        description={item.description}
                        image={item.image}
                        />
                    ))}
                </ul>
            </div>
        </motion.div>
        </section>
  )
}

export default OurClassesSection