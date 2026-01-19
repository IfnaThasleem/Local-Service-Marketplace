import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { MapPin, DollarSign } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function TechnicianJobs() {
  const navigate = useNavigate();

  const jobs = [
    {
      id: 1,
      title: "Bathroom Plumbing",
      location: "Galle",
      budget: "100 - 200",
    },
    {
      id: 2,
      title: "House Cleaning",
      location: "Negombo",
      budget: "80 - 150",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Available Job Leads</h1>

        <div className="grid gap-6">
          {jobs.map((job) => (
            <Card key={job.id}>
              <CardContent className="p-6 space-y-3">
                <h2 className="text-lg font-semibold">{job.title}</h2>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>

                <div className="flex items-center gap-2 text-sm font-semibold text-green-600">
                  <DollarSign className="w-4 h-4" /> {job.budget}
                </div>

                <Button
                  className="bg-blue-600 hover:bg-blue-700 w-full"
                  onClick={() =>
                    navigate(`/technician/bid/${job.id}`)
                  }
                >
                  Place Bid
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
