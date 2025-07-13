import { AcademicCapIcon, HomeModernIcon, UserGroupIcon } from '@heroicons/react/16/solid';
import type { BenefitType } from '@/shared/types';

const benefits: Array<BenefitType>=[
    {
        icon: <HomeModernIcon className='h-6 w-6'/>,
        title: "State of the Art Facilities",
        description: "Our gym is equipped with the latest fitness technology and equipment to ensure you have the best workout experience.",
    },

    {
        icon: <UserGroupIcon className='h-6 w-6'/>,
        title: "100's of Diverse Classes",
        description: "We offer a wide range of classes to suit all fitness levels and interests, from yoga to high-intensity interval training.",
    },
    

    {
        icon: <AcademicCapIcon className='h-6 w-6'/>,
        title: "Expert Trainers",
        description: "Our certified trainers are here to guide you through your fitness journey, providing personalized training plans and support.",
    },
    

]
const CardBenefit = () => {
  return (
    <div className='mt-20 w-full h-full md:flex md:justify-between items-center md:gap-8 md:mt-10'>
        {benefits.map((benefit,index)=>(
    <div key={index} className="group relative overflow-hidden h-72 w-3/4 bg-[#FFA6A3] rounded-xl">
      <div className=" absolute flex justify-center items-center w-3/4 h-64 bg-gray-50 z-10 top-4 left-4 opacity-50 rounded-2xl blur duration-300 group-hover:flex  group-hover:flex-row group-hover:justify-center group-hover:items-center  group-hover:blur-none [transform:rotate3d(1_,-1,_1,_30deg)] duration-500 group-hover:[transform:rotate3d(1_,-1,_1,_0deg)]" />
      <div className=" absolute w-auto h-auto z-10 top-4 left-4 p-3 rounded-2xl  grid grid-cols-1 justify-center items-center gap-4 [transform:rotate3d(1_,-1,_1,_30deg)] duration-500 group-hover:[transform:rotate3d(1_,-1,_1,_0deg)]">
        {/* ---- CARD CONTENT ---- */}
        <div className='grid grid-rows-1 gap-3 items-center justify-center'>
        {/* ---- ICON ---- */}
        <div className='flex flex-row justify-center items-center gap-2'>
        <div className='rounded-full w-10 h-auto bg-[#FF6B66] p-2  items-center text-center'>
            {benefit.icon}
        </div>
        </div>
        {/* ----TILLE AND DESCRIPTION ---- */}
        <div className='flex flex-col items-center justify-center gap-2'>
        <p className=' text-sm font-bold'>
        <span className="text-[#5E0000] ">{benefit.title}</span>
        </p>
        <p className="text-gray-800 font-bold text-sm">
         {benefit.description}
        </p>
        </div>
        {/* ---- BUTTON ---- */}
        <div className='flex flex-row justify-center items-center gap-2 mt-4'>

        <button className="bg-gray-50 px-3 py-2 rounded-xl h-auto w-fit text-center hover:bg-gray-50 duration-300">
          See more
        </button>

        </div>
      </div>
      </div>
      <svg y={0} xmlns="http://www.w3.org/2000/svg" x={0} width={100} viewBox="0 0 10 10" preserveAspectRatio="xMidYMid meet" height={100} className="fill-[#FF6B66] w-64 h-64 absolute -bottom-20 -left-32">
        <path d="M0,5A5,5,0,1,0,5,0,5,5,0,0,0,0,5ZM8.12,5A3.12,3.12,0,1,1,5,1.88,3.12,3.12,0,0,1,8.12,5Z" />
      </svg>
    </div>
        ))}
    </div>
  );
}

export default CardBenefit;
