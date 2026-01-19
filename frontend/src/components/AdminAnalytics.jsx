import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { TrendingUp, TrendingDown, DollarSign, Users, Briefcase, Star, Award, Target } from 'lucide-react';
import { Progress } from './ui/progress';

export function AdminAnalytics({ metrics, jobs, vendors, customers, settings }) {
  const jobCompletionRate = jobs.length > 0 ? (metrics.completedJobs / jobs.length) * 100 : 0;

  const avgJobBudget = jobs.length > 0
    ? jobs.reduce((sum, job) => sum + ((job.budget.min + job.budget.max) / 2), 0) / jobs.length
    : 0;

  const activeVendors = vendors.filter(v => v.isActive && v.verificationStatus === 'approved').length;
  const activeCustomers = customers.filter(c => c.isActive).length;

  const vendorsByTier = {
    basic: vendors.filter(v => v.subscriptionTier === 'basic').length,
    premium: vendors.filter(v => v.subscriptionTier === 'premium').length,
    enterprise: vendors.filter(v => v.subscriptionTier === 'enterprise').length,
  };

  const jobsByStatus = {
    open: jobs.filter(j => j.status === 'open').length,
    bidding: jobs.filter(j => j.status === 'bidding').length,
    inProgress: jobs.filter(j => j.status === 'in-progress').length,
    completed: jobs.filter(j => j.status === 'completed').length,
    cancelled: jobs.filter(j => j.status === 'cancelled').length,
    expired: jobs.filter(j => j.status === 'expired').length,
  };

  const jobsByUrgency = {
    normal: jobs.filter(j => j.urgency === 'normal').length,
    urgent: jobs.filter(j => j.urgency === 'urgent').length,
    emergency: jobs.filter(j => j.urgency === 'emergency').length,
  };

  // Safe top 5 vendors by rating
const topVendors = (vendors || [])
  .filter(v => v.rating !== undefined && v.rating !== null) // only vendors with valid rating
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 5);

// Safe recent 5 jobs by creation date
const Jobs = (jobs || [])
  .filter(job => job.createdAt) // remove jobs without a createdAt
  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${metrics.totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {settings.commissionRate}% commission on {metrics.completedJobs} jobs
            </p>
            <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+12% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCustomers + activeVendors}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {activeCustomers} customers, {activeVendors} vendors
            </p>
            <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+8% growth rate</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Job Completion Rate</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobCompletionRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              {metrics.completedJobs} of {jobs.length} total jobs
            </p>
            <Progress value={jobCompletionRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Job Value</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${avgJobBudget.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Average budget per job posting</p>
            <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+5% increase</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts & Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Job Status */}
        <Card>
          <CardHeader>
            <CardTitle>Job Status Distribution</CardTitle>
            <CardDescription>Current status of all jobs on the platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(jobsByStatus).map(([status, count]) => (
              <div key={status}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{status.charAt(0).toUpperCase() + status.slice(1)}</span>
                  <span className="text-sm text-muted-foreground">{count}</span>
                </div>
                <Progress value={(count / jobs.length) * 100} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Vendor Subscription */}
        <Card>
          <CardHeader>
            <CardTitle>Vendor Subscription Distribution</CardTitle>
            <CardDescription>Breakdown of vendors by subscription tier</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(vendorsByTier).map(([tier, count]) => (
              <div key={tier}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{tier.charAt(0).toUpperCase() + tier.slice(1)}</span>
                  <span className="text-sm text-muted-foreground">{count}</span>
                </div>
                <Progress value={(count / vendors.length) * 100} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Job Urgency */}
        <Card>
          <CardHeader>
            <CardTitle>Job Urgency Levels</CardTitle>
            <CardDescription>Distribution of jobs by urgency</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(jobsByUrgency).map(([level, count]) => (
              <div key={level}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{level.charAt(0).toUpperCase() + level.slice(1)}</span>
                  <span className="text-sm text-muted-foreground">{count}</span>
                </div>
                <Progress value={(count / jobs.length) * 100} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Vendors */}
        <Card>
          <CardHeader>
            <CardTitle>Top Rated Vendors</CardTitle>
            <CardDescription>Highest rated vendors on the platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topVendors.map((vendor, index) => (
                <div key={vendor.id} className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{vendor.name}</div>
                    <div className="text-xs text-muted-foreground">{vendor.completedJobs} jobs completed</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{vendor.rating.toFixed(1)}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform Health */}
      <Card>
        <CardHeader>
          <CardTitle>Platform Health Indicators</CardTitle>
          <CardDescription>Key metrics for platform performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                <span className="font-medium">User Engagement</span>
              </div>
              <div className="text-3xl font-bold">{((activeCustomers / customers.length) * 100).toFixed(0)}%</div>
              <div className="text-sm text-muted-foreground">Customer activity rate</div>
              <Progress value={(activeCustomers / customers.length) * 100} />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-green-600" />
                <span className="font-medium">Vendor Quality</span>
              </div>
              <div className="text-3xl font-bold">{((activeVendors / vendors.length) * 100).toFixed(0)}%</div>
              <div className="text-sm text-muted-foreground">Approved & active vendors</div>
              <Progress value={(activeVendors / vendors.length) * 100} />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-purple-600" />
                <span className="font-medium">Job Success Rate</span>
              </div>
              <div className="text-3xl font-bold">{jobCompletionRate.toFixed(0)}%</div>
              <div className="text-sm text-muted-foreground">Jobs completed successfully</div>
              <Progress value={jobCompletionRate} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
