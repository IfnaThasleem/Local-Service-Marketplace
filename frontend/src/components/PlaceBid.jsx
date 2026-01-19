import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";

export function PlaceBid() {
  const { id } = useParams(); // job id
  const navigate = useNavigate();

  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      jobId: id,
      price,
      message,
    });

    alert("Bid submitted successfully!");
    navigate("/technician/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-4">Place Your Bid</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="number"
              placeholder="Bid Price (LKR)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />

            <Textarea
              placeholder="Message to customer"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />

            <Button className="w-full bg-[#2563EB] text-white">
              Submit Bid
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
