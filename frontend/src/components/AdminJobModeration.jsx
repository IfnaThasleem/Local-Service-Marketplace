import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { toast } from 'sonner';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

export function AdminJobModeration({ jobs }) {
  const [jobList, setJobList] = useState(jobs);

  const handleApproveJob = (jobId) => {
    setJobList((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, status: 'approved' } : job))
    );
    toast.success('Job approved');
  };

  const handleRejectJob = (jobId) => {
    setJobList((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, status: 'rejected' } : job))
    );
    toast.error('Job rejected');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Job Moderation</CardTitle>
        <CardDescription>Approve or reject posted jobs</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job Title</TableHead>
                <TableHead>Posted By</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobList.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No jobs found
                  </TableCell>
                </TableRow>
              ) : (
                jobList.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell>{job.title}</TableCell>
                    <TableCell>{job.postedBy}</TableCell>
                    <TableCell>{job.category}</TableCell>
                    <TableCell>
                      {job.status === 'pending' && (
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                          <Clock className="h-3 w-3 mr-1" />
                          Pending
                        </Badge>
                      )}
                      {job.status === 'approved' && (
                        <Badge variant="default" className="bg-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Approved
                        </Badge>
                      )}
                      {job.status === 'rejected' && (
                        <Badge variant="destructive">
                          <XCircle className="h-3 w-3 mr-1" />
                          Rejected
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      {job.status === 'pending' && (
                        <>
                          <Button size="sm" onClick={() => handleApproveJob(job.id)}>
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleRejectJob(job.id)}>
                            Reject
                          </Button>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
