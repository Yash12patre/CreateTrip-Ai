import { useState } from "react";
import { CalendarDays, MapPin, Share2, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

function InfoSection({ trip }) {
  const [sharing, setSharing] = useState(false);
  const location = trip?.userSelection?.location?.label ?? trip?.userSelection?.location;
  const days = trip?.userSelection?.noOfDays;

  const shareTrip = async () => {
    const shareData = {
      title: `Trip to ${location || "my destination"}`,
      text: "Take a look at this travel itinerary.",
      url: window.location.href,
    };

    setSharing(true);
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareData.url);
        toast.success("Trip link copied to clipboard.");
      } else {
        throw new Error("Sharing and clipboard access are not available in this browser.");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Could not share trip:", error);
        toast.error("Could not share this trip. Please try again.");
      }
    } finally {
      setSharing(false);
    }
  };

  return (
    <section>
      <div className="relative flex min-h-48 items-center overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/15 via-muted to-accent p-6 sm:min-h-56 sm:p-10">
        <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-background/30 blur-2xl" aria-hidden="true" />
        <div className="relative max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            Your travel itinerary
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            {location || "Your trip"}
          </h1>
          <p className="mt-2 text-muted-foreground">
            A personalized plan, ready for you to explore.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {days && (
            <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm">
              <CalendarDays className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              {days} {Number(days) === 1 ? "day" : "days"}
            </span>
          )}
          {trip?.userSelection?.budget && (
            <span className="rounded-full border bg-card px-3 py-1.5 text-sm">
              {trip.userSelection.budget} budget
            </span>
          )}
          {trip?.userSelection?.traveler && (
            <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm">
              <Users className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              {trip.userSelection.traveler}
            </span>
          )}
        </div>
        <Button type="button" variant="outline" onClick={shareTrip} disabled={sharing} className="gap-2">
          <Share2 className="h-4 w-4" aria-hidden="true" />
          {sharing ? "Sharing…" : "Share trip"}
        </Button>
      </div>
    </section>
  );
}

export default InfoSection;
