import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Briefcase, CheckCircle, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function CustomerDashboard() {
  const navigate = useNavigate();

  // Dummy data (will replace with backend later)
  const stats = [
    { title: "Active Jobs", value: 2, icon: Clock },
    { title: "Completed Jobs", value: 5, icon: CheckCircle },
    { title: "Total Requests", value: 7, icon: Briefcase }
  ];

  const recentRequests = [
    { service: "Electrician", status: "Pending", date: "2026-01-10" },
    { service: "Plumber", status: "Accepted", date: "2026-01-08" },
    { service: "Cleaner", status: "Completed", date: "2026-01-05" }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold">Customer Dashboard</h1>
        <Button
          className="bg-[#2563EB]"
          onClick={() => navigate("/post-job")}
        >
          + Post a Job
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((item, index) => {
          const Icon = item.icon;
          return (
            <Card key={index}>
              <CardContent className="flex items-center gap-4 p-6">
                <div className="bg-[#2563EB]/10 p-3 rounded-full">
                  <Icon className="text-[#2563EB]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{item.title}</p>
                  <h2 className="text-xl font-semibold">{item.value}</h2>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Requests */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">
            Recent Service Requests
          </h2>

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2">Service</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentRequests.map((req, index) => (
                <tr key={index} className="border-b last:border-none">
                  <td className="py-3">{req.service}</td>
                  <td>
                    <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-600">
                      {req.status}
                    </span>
                  </td>
                  <td>{req.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
