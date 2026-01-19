import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { CheckCircle, XCircle, Clock, Star, Mail, Phone, Calendar } from 'lucide-react';
import { toast } from 'sonner';

export function AdminVendorVerification({ vendors, onUpdateVendorStatus }) {
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  const pendingVendors = vendors.filter((v) => v.verificationStatus === 'pending');
  const approvedVendors = vendors.filter((v) => v.verificationStatus === 'approved');
  const rejectedVendors = vendors.filter((v) => v.verificationStatus === 'rejected');

  const handleReviewVendor = (vendor) => {
    setSelectedVendor(vendor);
    setIsReviewDialogOpen(true);
    setRejectionReason('');
  };

  const handleApprove = () => {
    if (selectedVendor) {
      onUpdateVendorStatus(selectedVendor.id, 'approved');
      toast.success(`${selectedVendor.name} has been approved`);
      setIsReviewDialogOpen(false);
      setSelectedVendor(null);
    }
  };

  const handleReject = () => {
    if (selectedVendor && rejectionReason.trim()) {
      onUpdateVendorStatus(selectedVendor.id, 'rejected');
      toast.error(`${selectedVendor.name} has been rejected`);
      setIsReviewDialogOpen(false);
      setSelectedVendor(null);
      setRejectionReason('');
    } else {
      toast.error('Please provide a rejection reason');
    }
  };

  const renderVendorRow = (vendor) => (
    <TableRow key={vendor.id}>
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>{vendor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{vendor.name}</div>
            <div className="text-sm text-muted-foreground">ID: {vendor.id}</div>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="h-3 w-3 text-gray-400" />
            {vendor.email}
          </div>
          {vendor.phone && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="h-3 w-3 text-gray-400" />
              {vendor.phone}
            </div>
          )}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1">
          {vendor.serviceTypes.map((service) => (
            <Badge key={service} variant="outline" className="text-xs">{service}</Badge>
          ))}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span>{vendor.rating.toFixed(1)}</span>
          <span className="text-xs text-muted-foreground">({vendor.reviewCount})</span>
        </div>
        <div className="text-xs text-muted-foreground mt-1">{vendor.completedJobs} jobs</div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-3 w-3" /> {new Date(vendor.createdAt).toLocaleDateString()}
        </div>
      </TableCell>
      <TableCell>
        {vendor.verificationStatus === 'pending' && (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" /> Pending
          </Badge>
        )}
        {vendor.verificationStatus === 'approved' && (
          <Badge variant="default" className="bg-green-600">
            <CheckCircle className="h-3 w-3 mr-1" /> Approved
          </Badge>
        )}
        {vendor.verificationStatus === 'rejected' && (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" /> Rejected
          </Badge>
        )}
      </TableCell>
      <TableCell className="text-right">
        {vendor.verificationStatus === 'pending' ? (
          <Button size="sm" onClick={() => handleReviewVendor(vendor)}>Review</Button>
        ) : (
          <Button variant="outline" size="sm" onClick={() => handleReviewVendor(vendor)}>View Details</Button>
        )}
      </TableCell>
    </TableRow>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Vendor Verification</CardTitle>
        <CardDescription>Approve or reject vendor verification requests</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vendor</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Services</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingVendors.map(renderVendorRow)}
            {approvedVendors.map(renderVendorRow)}
            {rejectedVendors.map(renderVendorRow)}
          </TableBody>
        </Table>
      </CardContent>

      <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review Vendor</DialogTitle>
            <DialogDescription>
              {selectedVendor?.name} - Verification Details
            </DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Enter rejection reason if rejecting vendor..."
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            className="mt-2"
          />
          <DialogFooter className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={handleReject}>Reject</Button>
            <Button onClick={handleApprove}>Approve</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
