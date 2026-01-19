import { Card, CardContent } from "./ui/card";

export function TechnicianActiveJobs() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      <h1 className="text-2xl font-semibold mb-6">Active Jobs</h1>

      <Card>
        <CardContent className="p-6">
          <p>No active jobs right now.</p>
        </CardContent>
      </Card>
    </div>
  );
}
