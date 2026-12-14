import { Link } from 'react-router-dom'

function HotelCardItem({ hotel }) {
    return (
        <div>
            <Link to={'https://www.google.com/maps/search/?api=1&query=' + hotel?.hotelAddress} target='_blank'>

                <div className='hover:scale-110 transition-all cursor-pointer'>
                    <img src='/placeholder.jpg' alt={hotel?.hotelName || 'Hotel'} className='rounded-xl h-[180px] w-full object-cover' />
                    <div className='my-2 flex flex-col gap-2'>
                        <h2 className='font-medium'>{hotel?.hotelName}</h2>
                        <h2 className=' text-xs text-gray-500 '> {hotel.hotelAddress}</h2>
                        <h2 className='text-sm'>💰 {hotel?.price}</h2>
                        <h2 className='text-sm'>⭐ {hotel?.rating}</h2>
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default HotelCardItem