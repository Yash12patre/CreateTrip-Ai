import { Button } from '@/components/ui/button';
import { IoIosSend } from "react-icons/io";



const InfoSection = ({trip}) => {
  const location = trip?.userSelection?.location?.label ?? trip?.userSelection?.location;
  return (
    <>
        <img src='/placeholder.jpg' alt={`View of ${location || 'your destination'}`}
        className='h-[340px] w-full object-cover rounded-xl'
        />
        <div className='flex items-center justify-between'>

           <div className='my-5 flex flex-col gap-2'>
             <h2 className='font-bold text-2xl'>
             {location}</h2>
               <div className='flex gap-5'>
                  <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>📅 {trip?.userSelection?.noOfDays} Days</h2>
                  <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>🥂 {trip?.userSelection?.budget} Budget</h2>
                  <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>💸 {trip?.userSelection?.traveler}</h2>
               </div>
           </div>
           <Button><IoIosSend /></Button>
        </div>
        
    </>

  )
}

export default InfoSection