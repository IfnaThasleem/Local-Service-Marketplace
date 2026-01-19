import { Card, CardContent } from "./ui/card";


export function TechnicianCompletedJobs() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      <h1 className="text-2xl font-semibold mb-6">Completed Jobs</h1>

      <Card>
        <CardContent className="p-6">
          <p>No completed jobs yet.</p>
        </CardContent>
      </Card>
    </div>
  );
}
