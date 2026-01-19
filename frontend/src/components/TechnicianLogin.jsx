import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import { Wrench } from "lucide-react";

export function TechnicianLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // TODO: Replace with actual authentication API
    if (email && password) {
      navigate("/technician/dashboard");
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Wrench className="mx-auto h-10 w-10 text-[#2563EB]" />
          <CardTitle>Technician Login</CardTitle>
          <CardDescription>Sign in to view available jobs</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </div>

            <div>
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="********"
              />
            </div>

            <Button type="submit" className="w-full bg-[#2563EB]">
              Login
            </Button>
          </form>

          <p className="text-sm text-center mt-4">
            Don’t have an account?{" "}
            <button
              onClick={() => navigate("/technician/register")}
              className="text-[#2563EB] hover:underline"
            >
              Register
            </button>
          </p>

          <p className="text-sm text-center mt-2">
            <button
              onClick={() => alert("Forgot password flow coming soon")}
              className="text-gray-500 hover:underline"
            >
              Forgot Password?
            </button>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
