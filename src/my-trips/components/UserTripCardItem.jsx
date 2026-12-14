import { CalendarDays, MapPin, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

function UserTripCardItem({ trip, onDelete, isDeleting }) {
  const location = trip?.userSelection?.location?.label ?? trip?.userSelection?.location;
  const days = trip?.userSelection?.noOfDays;
  const budget = trip?.userSelection?.budget;

  return (
    <article className="group relative overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md">
      <Link
        to={`/view-trip/${trip?.id}`}
        className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <div className="flex h-36 items-center justify-center bg-gradient-to-br from-primary/15 via-muted to-accent">
          <span className="rounded-2xl border bg-background/80 p-4 text-primary shadow-sm">
            <MapPin className="h-7 w-7" aria-hidden="true" />
          </span>
        </div>
        <div className="p-4 pr-14">
          <h2 className="truncate text-lg font-semibold">{location || "Untitled trip"}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            {days && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {days} {Number(days) === 1 ? "day" : "days"}
              </span>
            )}
            {budget && <span>{budget} budget</span>}
          </div>
        </div>
      </Link>
      <button
        type="button"
        onClick={onDelete}
        disabled={isDeleting}
        aria-label={`Delete trip to ${location || "destination"}`}
        title="Delete trip"
        className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border bg-background/90 text-muted-foreground shadow-sm transition-colors hover:bg-destructive hover:text-destructive-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  );
}

export default UserTripCardItem;
