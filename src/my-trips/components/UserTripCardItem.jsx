import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

function UserTripCardItem({ trip, onDelete, isDeleting }) {
    const location = trip?.userSelection?.location?.label ?? trip?.userSelection?.location;
  return (
    <div className='relative'>
      <Link to={'/view-trip/'+trip?.id} className='block hover:scale-105 transition-all'>
        <img src='/placeholder.jpg' alt={location || 'Trip destination'} className='object-cover rounded-xl h-[220px] w-full' />
        <div>
          <h2 className='font-bold text-xl'>{location}</h2>
          <h2 className='text-sm text-gray-500'>{trip?.userSelection?.noOfDays} Days trip with {trip?.userSelection?.budget} budget</h2>
        </div>
      </Link>
      <button
        type="button"
        onClick={onDelete}
        disabled={isDeleting}
        aria-label={`Delete trip to ${location || 'destination'}`}
        title="Delete trip"
        className="absolute right-3 top-3 z-10 rounded-full bg-white p-2 text-red-600 shadow hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  )
}

export default UserTripCardItem