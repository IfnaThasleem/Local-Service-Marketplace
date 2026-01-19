import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { toast } from 'sonner';

export function AdminPlatformSettings({ settings }) {
  const [platformName, setPlatformName] = useState(settings.platformName || '');
  const [supportEmail, setSupportEmail] = useState(settings.supportEmail || '');
  const [contactNumber, setContactNumber] = useState(settings.contactNumber || '');

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Platform Settings</CardTitle>
        <CardDescription>Update general platform information</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium text-muted-foreground">Platform Name</label>
          <Input value={platformName} onChange={(e) => setPlatformName(e.target.value)} className="mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Support Email</label>
          <Input value={supportEmail} onChange={(e) => setSupportEmail(e.target.value)} className="mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Contact Number</label>
          <Input value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} className="mt-1" />
        </div>
        <div className="pt-2">
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </CardContent>
    </Card>
  );
}
