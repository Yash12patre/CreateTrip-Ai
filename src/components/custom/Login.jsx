import { useState } from "react";
import axios from "axios";
import { useGoogleLogin } from "@react-oauth/google";
import { FcGoogle } from "react-icons/fc";
import { Plane, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const login = useGoogleLogin({
    onSuccess: async (tokenInfo) => {
      setLoading(true);
      try {
        const response = await axios.get("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: {
            Authorization: `Bearer ${tokenInfo.access_token}`,
            Accept: "application/json",
          },
        });
        if (!response.data?.email) {
          throw new Error("Google did not return an email address.");
        }
        localStorage.setItem("user", JSON.stringify(response.data));
        toast.success("Signed in successfully.");
        navigate("/", { replace: true });
      } catch (error) {
        console.error("Google sign-in failed:", error);
        toast.error("Could not complete Google sign-in. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    onError: (error) => {
      console.error("Google sign-in failed:", error);
      toast.error("Google sign-in failed. Please try again.");
    },
    scope: "openid profile email",
  });

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center justify-center px-4 py-10 sm:px-6">
      <section className="w-full max-w-md rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <Plane className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="mt-5 text-center">
          <div className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            CreateTrip AI
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Sign in to continue</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Sign in with Google to create personalized itineraries and keep all your saved trips together.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          className="mt-6 w-full gap-2"
          onClick={() => login()}
          disabled={loading}
        >
          <FcGoogle className="h-4 w-4" aria-hidden="true" />
          {loading ? "Signing in…" : "Continue with Google"}
        </Button>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Your trip details are saved to your account.
        </p>
      </section>
    </main>
  );
}

export default Login;
