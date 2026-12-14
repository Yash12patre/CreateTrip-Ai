import { MapPinned } from "lucide-react";

function PlaceCardItem({ place }) {
  const placeName = place?.placeName || "Suggested place";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeName)}`;

  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noreferrer"
      className="flex h-full gap-4 rounded-lg border bg-background p-3 transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label={`Find ${placeName} on Google Maps`}
    >
      <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 via-muted to-accent text-primary">
        <MapPinned className="h-6 w-6" aria-hidden="true" />
      </span>
      <div className="min-w-0 self-center">
        <h4 className="font-medium">{placeName}</h4>
        {place?.placeDetails && (
          <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted-foreground">
            {place.placeDetails}
          </p>
        )}
      </div>
    </a>
  );
}

export default PlaceCardItem;
