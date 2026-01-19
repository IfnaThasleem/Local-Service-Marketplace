import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

export function ServiceRequests() {
  const [requests, setRequests] = useState([
    {
      id: 1,
      service: "Electrician",
      description: "Fix switch board",
      status: "Pending"
    },
    {
      id: 2,
      service: "Plumber",
      description: "Bathroom pipe leakage",
      status: "Accepted"
    },
    {
      id: 3,
      service: "Cleaner",
      description: "Full house cleaning",
      status: "Completed"
    }
  ]);

  const cancelRequest = (id) => {
    setRequests(requests.filter((req) => req.id !== id));
  };

  const statusColor = (status) => {
    switch (status) {
      case "Pending":
        return "text-yellow-600 bg-yellow-100";
      case "Accepted":
        return "text-blue-600 bg-blue-100";
      case "Completed":
        return "text-green-600 bg-green-100";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      <h1 className="text-3xl font-semibold mb-6">My Service Requests</h1>

      <div className="grid gap-6">
        {requests.map((req) => (
          <Card key={req.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{req.service}</CardTitle>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor(
                  req.status
                )}`}
              >
                {req.status}
              </span>
            </CardHeader>

            <CardContent>
              <p className="text-gray-600 mb-4">{req.description}</p>

              {req.status === "Pending" && (
                <Button
                  variant="outline"
                  className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                  onClick={() => cancelRequest(req.id)}
                >
                  Cancel Request
                </Button>
              )}
            </CardContent>
          </Card>
        ))}

        {requests.length === 0 && (
          <p className="text-center text-gray-500">
            No service requests found.
          </p>
        )}
      </div>
    </div>
  );
}
