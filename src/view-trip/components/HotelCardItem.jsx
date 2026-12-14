import { BedDouble, MapPin, Star } from "lucide-react";

function HotelCardItem({ hotel }) {
  const search = [hotel?.hotelName, hotel?.hotelAddress].filter(Boolean).join(" ");
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(search)}`;

  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noreferrer"
      className="group block overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label={`Find ${hotel?.hotelName || "hotel"} on Google Maps`}
    >
      <div className="flex h-32 items-center justify-center bg-gradient-to-br from-primary/10 via-muted to-accent">
        <span className="rounded-2xl border bg-background/80 p-4 text-primary shadow-sm transition-transform group-hover:scale-105">
          <BedDouble className="h-7 w-7" aria-hidden="true" />
        </span>
      </div>
      <div className="space-y-2 p-4">
        <h3 className="font-semibold">{hotel?.hotelName || "Hotel suggestion"}</h3>
        {hotel?.hotelAddress && (
          <p className="flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{hotel.hotelAddress}</span>
          </p>
        )}
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {hotel?.price && <span>{hotel.price}</span>}
          {hotel?.rating && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
              {hotel.rating}
            </span>
          )}
        </div>
      </div>
    </a>
  );
}

export default HotelCardItem;
