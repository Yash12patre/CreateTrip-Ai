import PlaceCardItem from './PlaceCardItem';

function PlacesToVisit({ trip }) {
  // Defensive: check if tripData and itinerary are actual arrays
  const itinerary = trip?.tripData?.itinerary;
  if (!Array.isArray(itinerary) || itinerary.length === 0) {
    return (
      <div>
        <h2 className="font-bold text-2xl mt-3">Places To Visit</h2>
        <p className="text-gray-500 mt-2">No itinerary found for this trip.</p>
      </div>
    );
  }
  return (
    <div>
      <h2 className="font-bold text-2xl mt-3">Places To Visit</h2>
      <div>
        {itinerary.map((item, i) => (
          <div key={i}>
            <h2 className="font-medium text-lg mt-3">Day {item.day}</h2>
            <div className="gap-3 md:grid grid-cols-2">
              {Array.isArray(item.plan) && item.plan.length > 0
                ? item.plan.map((place, j) => (
                  <div key={j}>
                    <h2 className="font-medium text-purple-600 text-sm">{place.bestTime}</h2>
                    <PlaceCardItem place={place} />
                  </div>
                ))
                : (<p className="text-gray-400 col-span-2">No places planned for this day.</p>)
              }
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlacesToVisit;