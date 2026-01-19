import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Star } from "lucide-react";

export function ViewBids() {
  const bids = [
    {
      id: 1,
      technician: "Kamal Perera",
      price: 3500,
      rating: 4.5
    },
    {
      id: 2,
      technician: "Nimal Fernando",
      price: 3000,
      rating: 4.0
    },
    {
      id: 3,
      technician: "Suresh Kumar",
      price: 3800,
      rating: 5.0
    }
  ];

  const handleAccept = (technician) => {
    alert(`Bid accepted from ${technician}`);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      <h1 className="text-3xl font-semibold mb-6">View Bids</h1>

      <div className="grid gap-6">
        {bids.map((bid) => (
          <Card key={bid.id}>
            <CardHeader className="flex flex-row justify-between items-center">
              <CardTitle>{bid.technician}</CardTitle>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-yellow-500" />
                <span className="text-sm font-medium text-gray-700">
                  {bid.rating}
                </span>
              </div>
            </CardHeader>

            <CardContent className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <p className="text-lg font-semibold text-blue-600">
                Rs. {bid.price}
              </p>

              <Button
                className="bg-[#2563EB] hover:bg-blue-700"
                onClick={() => handleAccept(bid.technician)}
              >
                Accept Bid
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
