import { db } from '@/service/FirebaseConfig';
import { collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import UserTripCardItem from './components/UserTripCardItem';

const MyTrips = () => {
    const [userTrips,setUserTrips]=useState([]);
    const [loading,setLoading]=useState(true);
    const [tripToDelete,setTripToDelete]=useState(null);
    const [deletingTripId,setDeletingTripId]=useState(null);

    const navigate = useNavigate();
    useEffect(() => {
        const getUserTrips = async () => {
            try {
                const user = JSON.parse(localStorage.getItem('user'));
                if (!user?.email) {
                    navigate('/');
                    return;
                }

                const tripsQuery = query(
                    collection(db, 'AITrips'),
                    where('userEmail', '==', user.email)
                );
                const querySnapshot = await getDocs(tripsQuery);
                setUserTrips(querySnapshot.docs.map((tripDoc) => tripDoc.data()));
            } catch (error) {
                console.error('Could not load trips:', error);
                toast.error('Could not load your trips. Please try again.');
            } finally {
                setLoading(false);
            }
        };
        getUserTrips();
    }, [navigate])

    const handleDeleteTrip = async () => {
        if (!tripToDelete?.id) return;

        setDeletingTripId(tripToDelete.id);
        try {
            await deleteDoc(doc(db, 'AITrips', tripToDelete.id));
            setUserTrips((trips) => trips.filter((trip) => trip.id !== tripToDelete.id));
            toast.success('Trip deleted successfully.');
            setTripToDelete(null);
        } catch (error) {
            console.error('Could not delete trip:', error);
            toast.error(
                error.code === 'permission-denied'
                    ? 'Firestore rules do not allow deleting this trip.'
                    : 'Could not delete this trip. Please try again.'
            );
        } finally {
            setDeletingTripId(null);
        }
    };

    return (
        <div className='sm:px-10 md:px-32 lg:px-56 xl:px-10 px-5 mt-10'>

        <h2 className='font-bold text-3xl'>MyTrips</h2>
            <div className='grid grid-cols-2 mt-10 md:grid-cols-3 gap-5'>

               {loading
                   ? [1,2,3,4,5,6].map((item,index)=>(
                    <div key={index} className='h-[250px] w-full bg-sky-200 animate-pulse rounded-xl'>

                    </div>
                   ))
                   : userTrips.length > 0
                       ? userTrips.map((trip) => (
                           <UserTripCardItem
                               trip={trip}
                               key={trip.id}
                               isDeleting={deletingTripId === trip.id}
                               onDelete={() => setTripToDelete(trip)}
                           />
                       ))
                       : <p className="text-gray-500 col-span-full">You have not created any trips yet.</p>
               }
            </div>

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
                                : ''}. This action cannot be undone.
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
                            {deletingTripId ? 'Deleting…' : 'Delete trip'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default MyTrips