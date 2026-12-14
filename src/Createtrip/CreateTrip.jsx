import { useState } from 'react'
import { Input } from "@/components/ui/input"
import { SelectBudgetOptions, SelectTravelsList } from '@/constants/Options';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { generateTrip } from '@/service/TripApi';
import { FcGoogle } from "react-icons/fc";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { doc, setDoc } from "firebase/firestore"
import { db } from "@/service/FirebaseConfig"
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';

function CreateTrip() {
  const [formData, setFormData] = useState({
    location: '',
    noOfDays: '',
    budget: '',
    traveler: ''
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleInputChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const login = useGoogleLogin({
    onSuccess: (codeResp) => getUserProfile(codeResp),
    onError: (error) => {
      console.log(error);
      toast.error('Google login failed');
    }
  });

  const OnGenerateTrip = async () => {
    const user = localStorage.getItem('user');
    if (!user) {
      setOpenDialog(true);
      return;
    }

    const { noOfDays, budget, location, traveler } = formData;

    if (!location.trim() || !budget || !traveler || !noOfDays || Number(noOfDays) < 1 || Number(noOfDays) > 10) {
      toast.error('Please fill all details correctly. Days should be between 1-10.');
      return;
    }

    setLoading(true);

    try {
      const { data } = await generateTrip({
        ...formData,
        location: location.trim(),
        noOfDays: Number(noOfDays)
      });
      await SaveAiTrip(data);

    } catch (error) {
      console.error("Error generating trip:", error);
      toast.error(error.response?.data?.error || "Unable to generate your trip. Please try again.");
      setLoading(false);
    }
  };

  const SaveAiTrip = async (tripData) => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const docId = Date.now().toString();

      await setDoc(doc(db, "AITrips", docId), {
        userSelection: {
          ...formData,
          location: { label: formData.location.trim() }
        },
        tripData,
        userEmail: user?.email,
        userName: user?.name,
        id: docId,
        createdAt: new Date().toISOString()
      });

      toast.success('Trip generated successfully!');
      navigate('/view-trip/' + docId);

    } catch (error) {
      console.error("Error saving trip data:", error);
      toast.error("Failed to save trip. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getUserProfile = async (tokenInfo) => {
    try {
      const response = await axios.get(
        `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo.access_token}`,
        {
          headers: {
            Authorization: `Bearer ${tokenInfo.access_token}`,
            Accept: 'application/json'
          }
        }
      );

      localStorage.setItem('user', JSON.stringify(response.data));
      setOpenDialog(false);
      toast.success('Login successful!');

      OnGenerateTrip();

    } catch (error) {
      console.error('Error fetching user profile:', error);
      toast.error('Failed to fetch user profile');
    }
  };

  return (
    <div className='sm:px-10 md:px-32 lg:px-56 xl:px-10 px-5 mt-10'>
      <h2 className='font-inter font-bold text-3xl'>Tell us your travel preferences</h2>
      <p className='mt-3 text-xl text-gray-700'>
        Just provide some basic information, and our trip planner will generate a customized itinerary
      </p>

      <div className='mt-20 flex flex-col gap-10'>
        <div>
          <h2 className='text-xl my-3 font-medium'>What is your destination?</h2>
          <Input
            placeholder="Enter your destination (e.g., Mumbai, Paris, Tokyo)"
            onChange={(e) => handleInputChange('location', e.target.value)}
            value={formData.location}
            type="text"
          />
        </div>

        <div>
          <h2 className='text-xl my-3 font-medium'>How many days?</h2>
          <Input
            placeholder="Ex: 3"
            onChange={(e) => handleInputChange('noOfDays', e.target.value)}
            value={formData.noOfDays}
            type="number"
            min="1"
            max="10"
          />
          <p className='text-sm text-gray-500 mt-1'>1-10 days</p>
        </div>
      </div>

      <div>
        <h2 className='text-xl my-3 font-medium'>Traveling with?</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5'>
          {SelectTravelsList.map((item, index) => (
            <div
              key={index}
              onClick={() => handleInputChange('traveler', item.title)}
              className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg transition-shadow ${
                formData.traveler === item.title ? 'shadow-lg border-black bg-blue-50' : ''
              }`}
            >
              <div className='text-2xl'>{item.icon}</div>
              <h2 className='font-bold text-lg mt-2'>{item.title}</h2>
              <p className='text-sm text-gray-500 mt-1'>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className='text-xl my-3 font-medium'>Budget?</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5'>
          {SelectBudgetOptions.map((item, index) => (
            <div
              key={index}
              onClick={() => handleInputChange('budget', item.title)}
              className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg transition-shadow ${
                formData.budget === item.title ? 'shadow-lg border-black bg-blue-50' : ''
              }`}
            >
              <div className='text-2xl'>{item.icon}</div>
              <h2 className='font-bold text-lg mt-2'>{item.title}</h2>
              <p className='text-sm text-gray-500 mt-1'>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className='mt-10 mb-10 flex justify-end'>
        <Button
          onClick={OnGenerateTrip}
          disabled={loading}
          className="px-8 py-2 text-lg bg-blue-600 hover:bg-blue-700"
        >
          {loading ? (
            <>
              <AiOutlineLoading3Quarters className='h-5 w-5 animate-spin mr-2' />
              Generating Trip...
            </>
          ) : (
            "Generate Trip"
          )}
        </Button>
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sign In Required</DialogTitle>
            <DialogDescription>
              <div className="flex flex-col items-center text-center">
                <img src="/logo.svg" alt="Logo" className="h-12 w-12 mb-4" />
                <h2 className='font-bold text-lg mt-4'>Sign In with Google</h2>
                <p className="mt-2">Sign in to generate your personalized trip itinerary</p>
                <Button
                  onClick={login}
                  className="w-full mt-5 flex gap-2 items-center justify-center"
                >
                  <FcGoogle className='h-5 w-5' />
                  Sign In with Google
                </Button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default CreateTrip