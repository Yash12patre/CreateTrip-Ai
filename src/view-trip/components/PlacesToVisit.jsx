import { CalendarDays } from "lucide-react";
import PlaceCardItem from "./PlaceCardItem";

function PlacesToVisit({ trip }) {
  const itinerary = trip?.tripData?.itinerary;

  return (
    <section className="mt-10">
      <div className="mb-5">
        <p className="text-sm font-medium text-primary">Explore</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">Your itinerary</h2>
      </div>
      {!Array.isArray(itinerary) || itinerary.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card p-5 text-sm text-muted-foreground">
          No itinerary found for this trip.
        </div>
      ) : (
        <div className="space-y-5">
          {itinerary.map((item, index) => (
            <article key={`${item.day ?? index}-${index}`} className="rounded-xl border bg-card p-4 sm:p-5">
              <div className="mb-4 flex items-center gap-2">
                <span className="rounded-lg bg-primary/10 p-2 text-primary">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-semibold">Day {item.day ?? index + 1}</h3>
              </div>
              {Array.isArray(item.plan) && item.plan.length > 0 ? (
                <div className="grid gap-3 md:grid-cols-2">
                  {item.plan.map((place, placeIndex) => (
                    <div key={`${place.placeName ?? "place"}-${placeIndex}`}>
                      {place.bestTime && (
                        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          {place.bestTime}
                        </p>
                      )}
                      <PlaceCardItem place={place} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No places planned for this day.</p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default PlacesToVisit;
