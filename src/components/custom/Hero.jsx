import { ArrowRight, CalendarDays, MapPin, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Sparkles,
    title: "Made for you",
    description: "Get an itinerary shaped around your destination, budget, and travel group.",
  },
  {
    icon: CalendarDays,
    title: "Easy to follow",
    description: "See your plans organized by day, with suggested times and places.",
  },
  {
    icon: MapPin,
    title: "All in one place",
    description: "Keep hotel ideas and places to visit together in a saved trip.",
  },
];

function Hero() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <div className="relative isolate overflow-hidden rounded-3xl border bg-card shadow-sm">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
          />
          <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:p-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-sm text-muted-foreground shadow-sm">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                AI-powered travel planning
              </div>
              <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Your next trip,{" "}
                <span className="text-primary">thoughtfully planned.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                Tell us where you want to go, how long you have, and what you
                enjoy. Get a day-by-day plan you can save and revisit.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="gap-2">
                  <Link to="/createtrip">
                    Plan a trip
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/my-trips">Explore my saved trips</Link>
                </Button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Free to use · Personalized ideas · Saved to your account
              </p>
            </div>

            <div className="mx-auto w-full max-w-md">
              <div className="rounded-2xl border bg-background p-5 shadow-lg shadow-black/5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Your itinerary starts here
                    </p>
                    <h2 className="mt-1 text-xl font-semibold tracking-tight">
                      A trip that feels like yours
                    </h2>
                  </div>
                  <span className="rounded-xl bg-primary/10 p-2.5 text-primary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6 rounded-xl border bg-muted/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Start with a destination
                      </p>
                      <p className="mt-1 text-lg font-semibold">Your next adventure</p>
                    </div>
                    <span className="rounded-full border bg-background px-2.5 py-1 text-xs text-muted-foreground">
                      Just for you
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {["Choose your travel style", "Set a budget and trip length", "Get a day-by-day plan"].map(
                    (item, index) => (
                      <div key={item} className="flex items-center gap-3 text-sm">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border bg-background text-xs font-medium text-muted-foreground">
                          {index + 1}
                        </span>
                        <span className="text-muted-foreground">{item}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Your preferences stay connected to your trip.
              </p>
            </div>
          </div>
        </div>

        <section aria-labelledby="features-heading" className="py-12 sm:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-primary">Travel planning, simplified</p>
            <h2 id="features-heading" className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Everything you need to get started
            </h2>
            <p className="mt-3 text-muted-foreground">
              Spend less time organizing and more time looking forward to your trip.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-xl border bg-card p-5 shadow-sm">
                <span className="inline-flex rounded-lg bg-muted p-2.5 text-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default Hero;
