import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Wallet,
  Briefcase,
  TrendingUp,
  Bell,
  MapPin,
  DollarSign,
  Clock,
  Menu,
} from "lucide-react";

export function TechnicianDashboard() {
  const navigate = useNavigate();

  const stats = {
    walletBalance: 2450.75,
    activeJobs: 2,
    newLeads: 8,
  };

  const activeJobs = [
    {
      id: 1,
      title: "Fix Kitchen Sink",
      location: "San Francisco, CA",
      amount: 150,
      status: "on-the-way",
      time: "2:00 PM",
    },
    {
      id: 2,
      title: "Install Ceiling Fan",
      location: "Oakland, CA",
      amount: 120,
      status: "scheduled",
      time: "Tomorrow 10:00 AM",
    },
  ];

  const newLeads = [
    {
      id: 1,
      title: "Deep House Cleaning",
      location: "Berkeley, CA",
      budget: "$80-$150",
      posted: "5 mins ago",
    },
    {
      id: 2,
      title: "Electrical Wiring",
      location: "San Jose, CA",
      budget: "$200-$300",
      posted: "15 mins ago",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-8">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">Technician Dashboard</h1>
          <Button onClick={() => navigate("/technician/login")}>
            Logout
          </Button>
        </div>

        {/* Wallet */}
        <Card>
          <CardContent className="p-6 flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Wallet Balance</p>
              <p className="text-3xl font-semibold">
                ${stats.walletBalance.toFixed(2)}
              </p>
            </div>
            <Wallet className="w-10 h-10 text-green-600" />
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card onClick={() => navigate("/technician/active-jobs")} className="cursor-pointer">
            <CardContent className="p-6 text-center">
              <Briefcase className="mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-semibold">{stats.activeJobs}</p>
              <p className="text-sm text-gray-500">Active Jobs</p>
            </CardContent>
          </Card>

          <Card onClick={() => navigate("/technician/jobs")} className="cursor-pointer">
            <CardContent className="p-6 text-center">
              <TrendingUp className="mx-auto mb-2 text-orange-500" />
              <p className="text-2xl font-semibold">{stats.newLeads}</p>
              <p className="text-sm text-gray-500">New Leads</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <DollarSign className="mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-semibold">$0</p>
              <p className="text-sm text-gray-500">Pending Earnings</p>
            </CardContent>
          </Card>
        </div>

        {/* Active Jobs */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Active Jobs</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {activeJobs.map((job) => (
              <Card key={job.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between mb-2">
                    <h3 className="font-semibold">{job.title}</h3>
                    <Badge>{job.status}</Badge>
                  </div>

                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex gap-2">
                      <MapPin className="w-4 h-4" /> {job.location}
                    </div>
                    <div className="flex gap-2">
                      <Clock className="w-4 h-4" /> {job.time}
                    </div>
                    <div className="flex gap-2 text-green-600 font-semibold">
                      <DollarSign className="w-4 h-4" /> ${job.amount}
                    </div>
                  </div>

                  <Button
                    className="mt-4 w-full bg-green-600"
                    onClick={() => navigate("/technician/active-jobs")}
                  >
                    Start Job
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* New Leads */}
        <div>
          <h2 className="text-xl font-semibold mb-4">New Job Leads</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {newLeads.map((lead) => (
              <Card key={lead.id}>
                <CardContent className="p-6">
                  <h3 className="font-semibold">{lead.title}</h3>
                  <p className="text-sm text-gray-600">{lead.location}</p>
                  <p className="text-green-600 font-semibold">{lead.budget}</p>

                  <Button
                    className="mt-4 w-full bg-blue-600"
                    onClick={() => navigate(`/technician/bid/${lead.id}`)}
                  >
                    Place Bid
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
