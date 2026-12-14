import HotelCardItem from "./HotelCardItem";

function Hotels({ trip }) {
  const hotels = trip?.tripData?.hotels;

  return (
    <section className="mt-8">
      <div className="mb-4">
        <p className="text-sm font-medium text-primary">Stay</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">Hotel recommendations</h2>
      </div>
      {Array.isArray(hotels) && hotels.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.map((hotel, index) => (
            <HotelCardItem key={`${hotel.hotelName}-${index}`} hotel={hotel} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed bg-card p-5 text-sm text-muted-foreground">
          No hotel recommendations available for this trip.
        </div>
      )}
    </section>
  );
}

export default Hotels;
