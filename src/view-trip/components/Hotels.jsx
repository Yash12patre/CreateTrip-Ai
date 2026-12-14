import HotelCardItem from './HotelCardItem'

function Hotels({ trip }) {
  const hotels = trip?.tripData?.hotels;

  return (
    <div>
      <h2 className='font-bold text-2xl my-5'>Hotel Recommendations</h2>
      {Array.isArray(hotels) && hotels.length > 0 ? (
        <div className='grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4'>
          {hotels.map((hotel, index) => (
            <HotelCardItem key={`${hotel.hotelName}-${index}`} hotel={hotel} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No hotel recommendations available.</p>
      )}
    </div>
  )
}

export default Hotels