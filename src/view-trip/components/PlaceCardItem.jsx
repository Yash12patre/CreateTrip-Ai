import { Link } from 'react-router-dom'

function PlaceCardItem({place}) {
  return (
    <Link to={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place?.placeName || '')} target='_blank'>

    <div className='border rounded-xl p-3 mt-2 flex gap-5 hover:scale-105 transition-all hover:shadow-sm'>
        <img src='/placeholder.jpg' alt={place?.placeName || 'Place'} className='flex gap-5 w-[130px] h-[100px] rounded-xl object-cover' />
        <div className='my-2'>
            <h2 className='font-bold text-lg '>{place.placeName}</h2>
            <p className='text-sm text-gray-400'>{place.placeDetails}</p>
        </div>
    </div>
    </Link>
  )
}

export default PlaceCardItem