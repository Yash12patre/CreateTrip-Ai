import { db } from '@/service/FirebaseConfig';
import { doc, getDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import InfoSection from '../components/InfoSection';
import Hotels from '../components/Hotels';
import PlacesToVisit from '../components/PlacesToVisit';

const Viewtrip = () => {
    const { tripId } = useParams();

    const [trip, setTrip] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {
        const getTripData = async () => {
            try {
                const docSnap = await getDoc(doc(db, 'AITrips', tripId));
                if (docSnap.exists()) {
                    setTrip(docSnap.data());
                } else {
                    setLoadError(true);
                }
            } catch (error) {
                console.error("Could not load trip:", error);
                setLoadError(true);
                toast.error("Could not load this trip. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        if (tripId) getTripData();
    }, [tripId]);

    if (loading) {
        return (
            <main className="mx-auto max-w-5xl space-y-5 px-4 py-8 sm:px-6 sm:py-12">
                <div className="h-52 animate-pulse rounded-2xl border bg-muted" />
                <div className="h-8 w-48 animate-pulse rounded bg-muted" />
                <div className="h-40 animate-pulse rounded-xl border bg-muted" />
            </main>
        );
    }

    if (loadError || !trip) {
        return (
            <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-12 text-center">
                <h1 className="text-2xl font-semibold">
                    {loadError ? 'Trip unavailable' : 'Trip not found'}
                </h1>
                <p className="mt-2 text-muted-foreground">
                    {loadError
                        ? 'We could not load this trip. Check your connection and try again.'
                        : 'This trip may have been deleted or the link may be incorrect.'}
                </p>
                <Button asChild className="mt-5">
                    <Link to="/my-trips">Back to my trips</Link>
                </Button>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
            <InfoSection trip={trip} />
            <Hotels trip={trip} />
            <PlacesToVisit trip={trip} />
        </main>
    );
};

export default Viewtrip;
