import { useState } from "react";
import { ArrowRight, LoaderCircle, MapPin } from "lucide-react";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectBudgetOptions, SelectTravelsList } from "@/constants/Options";
import { db } from "@/service/FirebaseConfig";
import { generateTrip } from "@/service/TripApi";

function CreateTrip() {
  const [formData, setFormData] = useState({
    location: "",
    noOfDays: "",
    budget: "",
    traveler: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (name, value) => {
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const saveTrip = async (tripData) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user?.email) {
      navigate("/login", { replace: true });
      return;
    }

    const docId = Date.now().toString();
    await setDoc(doc(db, "AITrips", docId), {
      userSelection: {
        ...formData,
        location: { label: formData.location.trim() },
        noOfDays: Number(formData.noOfDays),
      },
      tripData,
      userEmail: user.email,
      userName: user.name,
      id: docId,
      createdAt: new Date().toISOString(),
    });

    toast.success("Your trip is ready.");
    navigate(`/view-trip/${docId}`);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const days = Number(formData.noOfDays);

    if (
      !formData.location.trim() ||
      !Number.isInteger(days) ||
      days < 1 ||
      days > 10 ||
      !formData.budget ||
      !formData.traveler
    ) {
      toast.error("Choose a destination, 1–10 days, a budget, and a travel group.");
      return;
    }

    if (!localStorage.getItem("user")) {
      navigate("/login", { replace: true });
      return;
    }

    setLoading(true);
    try {
      const { data } = await generateTrip({
        ...formData,
        location: formData.location.trim(),
        noOfDays: days,
      });
      await saveTrip(data);
    } catch (error) {
      console.error("Could not create trip:", error);
      toast.error(
        error.response?.data?.error || "Could not create your trip. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          Your next trip
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Plan a trip that feels like yours
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Share a few preferences and get a personalized itinerary, hotel ideas, and places to explore.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="destination" className="text-sm font-medium">
                Where would you like to go?
              </label>
              <Input
                id="destination"
                placeholder="City or destination"
                value={formData.location}
                onChange={(event) => handleInputChange("location", event.target.value)}
                disabled={loading}
                autoComplete="address-level2"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="trip-days" className="text-sm font-medium">
                How many days?
              </label>
              <Input
                id="trip-days"
                type="number"
                min="1"
                max="10"
                step="1"
                placeholder="1–10 days"
                value={formData.noOfDays}
                onChange={(event) => handleInputChange("noOfDays", event.target.value)}
                disabled={loading}
                required
              />
              <p className="text-xs text-muted-foreground">Choose between 1 and 10 days.</p>
            </div>
          </div>
        </section>

        <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
          <div>
            <h2 className="font-semibold">Who is traveling?</h2>
            <p className="mt-1 text-sm text-muted-foreground">Choose the group that best describes your trip.</p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {SelectTravelsList.map((item) => {
              const selected = formData.traveler === item.title;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  disabled={loading}
                  onClick={() => handleInputChange("traveler", item.title)}
                  className={`rounded-lg border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 ${
                    selected
                      ? "border-primary bg-accent text-accent-foreground"
                      : "bg-background hover:bg-accent/50"
                  }`}
                >
                  <span className="text-xl" aria-hidden="true">{item.icon}</span>
                  <span className="mt-2 block font-medium">{item.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{item.desc}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
          <div>
            <h2 className="font-semibold">What is your budget?</h2>
            <p className="mt-1 text-sm text-muted-foreground">This helps us tailor your hotel and activity suggestions.</p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {SelectBudgetOptions.map((item) => {
              const selected = formData.budget === item.title;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  disabled={loading}
                  onClick={() => handleInputChange("budget", item.title)}
                  className={`rounded-lg border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 ${
                    selected
                      ? "border-primary bg-accent text-accent-foreground"
                      : "bg-background hover:bg-accent/50"
                  }`}
                >
                  <span className="text-xl" aria-hidden="true">{item.icon}</span>
                  <span className="mt-2 block font-medium">{item.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{item.desc}</span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/")}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={loading} className="gap-2">
            {loading ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                Creating your trip…
              </>
            ) : (
              <>
                Generate my trip
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
        </div>
      </form>
    </main>
  );
}

export default CreateTrip;
