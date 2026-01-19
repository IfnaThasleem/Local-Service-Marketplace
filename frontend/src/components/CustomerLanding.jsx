import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { useNavigate } from "react-router-dom";
import { CheckCircle, CreditCard, MapPin, Shield } from "lucide-react";

import heroImage from "../assets/images/hero.png";
import electricianImg from "../assets/images/electrician.jpeg";
import plumberImg from "../assets/images/plumber.jpeg";
import cleanerImg from "../assets/images/cleaner.jpeg";
import technicianImg from "../assets/images/technician.jpeg";

export function CustomerLanding() {
  const navigate = useNavigate();
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [actionType, setActionType] = useState(""); // "login" or "register"

  const services = [
    { name: "Electricians", img: electricianImg },
    { name: "Plumbers", img: plumberImg },
    { name: "Cleaners", img: cleanerImg },
    { name: "Technicians", img: technicianImg },
  ];

  const howItWorks = [
    { icon: CheckCircle, title: "Post a Job", description: "Describe your service requirement" },
    { icon: CreditCard, title: "Get Bids", description: "Compare offers from verified technicians" },
    { icon: MapPin, title: "Track Live", description: "Monitor technician arrival in real time" },
    { icon: Shield, title: "Pay Securely", description: "Escrow-protected payments" },
  ];

  // Open modal and set action type
  const openRoleModal = (type) => {
    setActionType(type);
    setShowRoleModal(true);
  };

  // Handle role selection
  const handleRoleSelect = (role) => {
    setShowRoleModal(false);

    if (role === "customer") navigate(actionType === "login" ? "/login" : "/register");
    if (role === "technician") navigate(actionType === "login" ? "/technician/login" : "/technician/register");
    if (role === "admin" && actionType === "login") navigate("/admin/login");
 // admin routes for later
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <span className="text-xl font-semibold">ServiceHub</span>
          <div className="flex items-center gap-4">
            <button onClick={() => openRoleModal("login")} className="hover:text-blue-600">Login</button>
            <Button onClick={() => openRoleModal("register")} className="bg-blue-600 text-white px-6 py-2">
              Register
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="bg-gradient-to-br from-[#2563EB] to-[#1e40af] text-white py-20 flex items-center justify-center relative"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-center bg-black/30 p-8 rounded">
          <h1 className="text-5xl mb-6 font-bold">
            Find trusted electricians, plumbers, and cleaners near you
          </h1>
          <p className="text-xl mb-8">
            Book reliable home services with real-time tracking and secure payments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => openRoleModal("register")} className="bg-white text-blue-600 px-8 py-4">
              Get Started
            </Button>
            <Button className="border-2 border-white bg-transparent text-white px-8 py-4">
              Explore Services
            </Button>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-3xl font-semibold">Service Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-8 text-center">
                  <img src={service.img} alt={service.name} className="w-20 h-20 mx-auto mb-4" />
                  <h3 className="text-xl">{service.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-3xl font-semibold">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-[#2563EB]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-[#2563EB]" />
                  </div>
                  <h3 className="text-xl mb-2">{step.title}</h3>
                  <p className="text-[#1F2937]/70">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1F2937] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg font-semibold">ServiceHub</span>
              </div>
            </div>
            <div>
              <h4 className="mb-4">About</h4>
            </div>
            <div>
              <h4 className="mb-4">Contact</h4>
            </div>
            <div>
              <h4 className="mb-4">Legal</h4>
              <ul className="space-y-2 text-white/70">
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* Role Selection Modal */}
      {showRoleModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full space-y-4 text-center">
            <h2 className="text-xl font-semibold">Select Your Role</h2>
            <div className="flex flex-col gap-3">
              <Button className="w-full" onClick={() => handleRoleSelect("customer")}>
                Customer
              </Button>
              <Button className="w-full" onClick={() => handleRoleSelect("technician")}>
                Technician
              </Button>
              <Button className="w-full" onClick={() => handleRoleSelect("admin")}>
                Admin
              </Button>
              <Button className="w-full bg-gray-300 text-black" onClick={() => setShowRoleModal(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
