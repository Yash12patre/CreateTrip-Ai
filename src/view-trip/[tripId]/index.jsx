import { db } from '@/service/FirebaseConfig';
import { doc, getDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import InfoSection from '../components/InfoSection';
import Hotels from '../components/Hotels';
import PlacesToVisit from '../components/PlacesToVisit';

const Viewtrip = () => {
    const { tripId } = useParams();

    const [trip, setTrip] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getTripData = async () => {
            try {
                const docSnap = await getDoc(doc(db, 'AITrips', tripId));
                if (docSnap.exists()) {
                    setTrip(docSnap.data());
                } else {
                    toast.error("Trip not found");
                }
            } catch (error) {
                console.error("Could not load trip:", error);
                toast.error("Could not load this trip. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        if (tripId) getTripData();
    }, [tripId]);

        return (
            <div className='p-10 md:px-20 lg:px-44 xl:px-56'>
            {loading ? <p className="text-gray-500">Loading trip...</p> : trip && (
                <>
                    <InfoSection trip={trip} />
                    <Hotels trip={trip}/>
                    <PlacesToVisit trip={trip}/>
                </>
            )}
        </div>
    );
};

export default Viewtrip;
