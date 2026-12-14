import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { createBrowserRouter, Navigate, Outlet, RouterProvider } from 'react-router-dom'
import CreateTrip from './Createtrip/CreateTrip.jsx'
import Header from './components/custom/Header.jsx'
import { Toaster } from './components/ui/sonner.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';
import Viewtrip from "@/view-trip/[tripId]/index.jsx" 
import MyTrips from './my-trips/MyTrips.jsx'
import Login from './components/custom/Login.jsx'
import ThemeProvider from './components/ThemeProvider.jsx'

function AppLayout() {
  return (
    <>
      <Header />
      <Toaster />
      <Outlet />
    </>
  )
}

function RequireAuth({ children }) {
  let isSignedIn = false;
  try {
    isSignedIn = Boolean(JSON.parse(localStorage.getItem('user'))?.email);
  } catch {
    localStorage.removeItem('user');
  }

  return isSignedIn ? children : <Navigate to="/login" replace />;
}

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <App /> },
      { path: 'login', element: <Login /> },
      {
        path: 'createtrip',
        element: <RequireAuth><CreateTrip /></RequireAuth>,
      },
      {
        path: 'view-trip/:tripId',
        element: <RequireAuth><Viewtrip /></RequireAuth>,
      },
      {
        path: 'my-trips',
        element: <RequireAuth><MyTrips /></RequireAuth>,
      },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_AUTH_CLIENT_ID}>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </GoogleOAuthProvider>
  </StrictMode>,
)
