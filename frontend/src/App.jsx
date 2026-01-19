import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

/* ================= CUSTOMER ================= */
import { CustomerLanding } from "./components/CustomerLanding";
import { CustomerLogin } from "./components/CustomerLogin";
import { CustomerRegister } from "./components/CustomerRegister";
import { CustomerDashboard } from "./components/CustomerDashboard";
import { PostJob } from "./components/PostJob";
import { ServiceRequests } from "./components/ServiceRequests";
import { ViewBids } from "./components/ViewBids";
import CustomerProfile from "./components/CustomerProfile";

/* ================= TECHNICIAN ================= */
import { TechnicianLogin } from "./components/TechnicianLogin";
import { TechnicianRegister } from "./components/TechnicianRegister";
import { TechnicianDashboard } from "./components/TechnicianDashboard";
import { TechnicianJobs } from "./components/TechnicianJobs";
import { TechnicianActiveJobs } from "./components/TechnicianActiveJobs";
import { TechnicianCompletedJobs } from "./components/TechnicianCompletedJobs";
import { PlaceBid } from "./components/PlaceBid";

/* ================= ADMIN ================= */
// Imported from your screenshot files
import { AdminLogin } from "./components/AdminLogin";
import { AdminDashboard } from "./components/AdminDashboard";
import { AdminAnalytics } from "./components/AdminAnalytics";
import { AdminDisputeManagement } from "./components/AdminDisputeManagement";
import { AdminJobModeration } from "./components/AdminJobModeration";
import { AdminPlatformSettings } from "./components/AdminPlatformSettings";
import { AdminUserManagement } from "./components/AdminUserManagement";
import { AdminVendorVerification } from "./components/AdminVendorVerification";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ===== PUBLIC / CUSTOMER ===== */}
        <Route path="/" element={<CustomerLanding />} />
        <Route path="/login" element={<CustomerLogin />} />
        <Route path="/register" element={<CustomerRegister />} />
        <Route path="/dashboard" element={<CustomerDashboard />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/requests" element={<ServiceRequests />} />
        <Route path="/view-bids" element={<ViewBids />} />
        <Route path="/profile" element={<CustomerProfile />} />

        {/* ===== TECHNICIAN ===== */}
        <Route path="/technician/login" element={<TechnicianLogin />} />
        <Route path="/technician/register" element={<TechnicianRegister />} />
        <Route path="/technician/dashboard" element={<TechnicianDashboard />} />
        <Route path="/technician/jobs" element={<TechnicianJobs />} />
        <Route path="/technician/active-jobs" element={<TechnicianActiveJobs />} />
        <Route path="/technician/completed-jobs" element={<TechnicianCompletedJobs />} />
        <Route path="/technician/bid/:id" element={<PlaceBid />} />

        {/* ===== ADMIN ===== */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
        <Route path="/admin/disputes" element={<AdminDisputeManagement />} />
        <Route path="/admin/moderation" element={<AdminJobModeration />} />
        <Route path="/admin/settings" element={<AdminPlatformSettings />} />
        <Route path="/admin/users" element={<AdminUserManagement />} />
        <Route path="/admin/verification" element={<AdminVendorVerification />} />

        {/* Fallback for 404 - Optional */}
        <Route path="*" element={<div>Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;