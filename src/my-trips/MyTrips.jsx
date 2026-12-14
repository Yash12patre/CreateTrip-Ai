import { collection, deleteDoc, doc, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { db } from "@/service/FirebaseConfig";
import UserTripCardItem from "./components/UserTripCardItem";

function MyTrips() {
  const [userTrips, setUserTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [tripToDelete, setTripToDelete] = useState(null);
  const [deletingTripId, setDeletingTripId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const getUserTrips = async () => {
      setLoading(true);
      setLoadError(false);
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?.email) {
          navigate("/login", { replace: true });
          return;
        }

        const tripsQuery = query(
          collection(db, "AITrips"),
          where("userEmail", "==", user.email)
        );
        const querySnapshot = await getDocs(tripsQuery);
        if (active) {
          setUserTrips(querySnapshot.docs.map((tripDoc) => tripDoc.data()));
        }
      } catch (error) {
        console.error("Could not load trips:", error);
        if (active) {
          setLoadError(true);
          toast.error("Could not load your trips. Please try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    getUserTrips();
    return () => {
      active = false;
    };
  }, [navigate, reloadKey]);

  const handleDeleteTrip = async () => {
    if (!tripToDelete?.id) return;

    setDeletingTripId(tripToDelete.id);
    try {
      await deleteDoc(doc(db, "AITrips", tripToDelete.id));
      setUserTrips((trips) => trips.filter((trip) => trip.id !== tripToDelete.id));
      toast.success("Trip deleted successfully.");
      setTripToDelete(null);
    } catch (error) {
      console.error("Could not delete trip:", error);
      toast.error(
        error.code === "permission-denied"
          ? "Firestore rules do not allow deleting this trip."
          : "Could not delete this trip. Please try again."
      );
    } finally {
      setDeletingTripId(null);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Your travel plans</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">My trips</h1>
          <p className="mt-2 text-muted-foreground">All your saved itineraries, together in one place.</p>
        </div>
        <Button asChild>
          <Link to="/createtrip">Plan a new trip</Link>
        </Button>
      </header>

      {loading ? (
        <div aria-label="Loading trips" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-64 animate-pulse rounded-xl border bg-muted" />
          ))}
        </div>
      ) : loadError ? (
        <section className="mt-8 rounded-xl border bg-card p-8 text-center">
          <p className="font-medium">Your trips could not be loaded.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Check your connection and Firebase configuration, then try again.
          </p>
          <Button className="mt-5" variant="outline" onClick={() => setReloadKey((key) => key + 1)}>
            Try again
          </Button>
        </section>
      ) : userTrips.length > 0 ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {userTrips.map((trip) => (
            <UserTripCardItem
              trip={trip}
              key={trip.id}
              isDeleting={deletingTripId === trip.id}
              onDelete={() => setTripToDelete(trip)}
            />
          ))}
        </div>
      ) : (
        <section className="mt-8 rounded-xl border border-dashed bg-card px-6 py-14 text-center">
          <h2 className="text-lg font-semibold">Your next adventure starts here</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            You haven’t saved a trip yet. Create a personalized itinerary and it will appear here.
          </p>
          <Button asChild className="mt-5">
            <Link to="/createtrip">Create your first trip</Link>
          </Button>
        </section>
      )}

      <Dialog
        open={Boolean(tripToDelete)}
        onOpenChange={(open) => {
          if (!open && !deletingTripId) setTripToDelete(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this trip?</DialogTitle>
            <DialogDescription>
              This will permanently delete the trip
              {tripToDelete?.userSelection?.location?.label
                ? ` to ${tripToDelete.userSelection.location.label}`
                : ""}. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setTripToDelete(null)}
              disabled={Boolean(deletingTripId)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteTrip}
              disabled={Boolean(deletingTripId)}
            >
              {deletingTripId ? "Deleting…" : "Delete trip"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}

export default MyTrips;
