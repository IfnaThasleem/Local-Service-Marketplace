// src/components/AdminDashboard.jsx
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export function AdminDashboard() {
  // ========== Dummy Data ==========
  const [adminInfo, setAdminInfo] = useState({
    name: "Admin User",
    email: "admin@example.com",
    password: "",
    role: "admin",
  });

  const [customers] = useState([
    { _id: "1", name: "John Doe", email: "john@example.com", status: "active", role: "customer" },
    { _id: "2", name: "Jane Smith", email: "jane@example.com", status: "inactive", role: "technician" },
  ]);

  const [vendors, setVendors] = useState([
    { _id: "1", name: "Vendor A", email: "vendorA@example.com", status: "pending" },
    { _id: "2", name: "Vendor B", email: "vendorB@example.com", status: "approved" },
  ]);

  const [jobs] = useState([
    { _id: "1", title: "Fix Sink", status: "open", customer: "John Doe", technician: "Jane Smith" },
    { _id: "2", title: "Install Fan", status: "completed", customer: "Jane Smith", technician: "John Doe" },
  ]);

  const [disputes, setDisputes] = useState([
    { _id: "1", title: "Job not completed", jobId: "1", status: "open" },
    { _id: "2", title: "Payment issue", jobId: "2", status: "resolved" },
  ]);

  const [metrics] = useState({
    totalCustomers: 2,
    totalVendors: 2,
    totalJobs: 2,
    totalDisputes: 2,
  });

  const [activeTab, setActiveTab] = useState("overview");

  // ========== Helper Functions ==========
  const statusColor = (status) => {
    switch (status) {
      case "active":
      case "approved":
      case "completed":
        return "bg-green-100 text-green-800";
      case "inactive":
      case "pending":
      case "open":
        return "bg-yellow-100 text-yellow-800";
      case "resolved":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Dummy action handlers
  const handleVendorApprove = (id) => {
    setVendors(vendors.map(v => v._id === id ? { ...v, status: "approved" } : v));
    alert("Vendor approved!");
  };

  const handleDisputeResolve = (id) => {
    setDisputes(disputes.map(d => d._id === id ? { ...d, status: "resolved" } : d));
    alert("Dispute resolved!");
  };

  const handleAdminUpdate = (e) => {
    e.preventDefault();
    alert("Admin info updated!");
  };

  // ========== Render ==========
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================= Navbar ================= */}
      <nav className="bg-white shadow px-6 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
        <div className="relative">
          <button className="flex items-center gap-2 bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 transition">
            {adminInfo.name}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg hidden group-hover:block">
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">Profile</button>
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">Logout</button>
          </div>
        </div>
      </nav>

      {/* ================= Tabs ================= */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-white rounded-md shadow-sm mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="verification">Verification</TabsTrigger>
            <TabsTrigger value="jobs">Jobs</TabsTrigger>
            <TabsTrigger value="disputes">Disputes</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* ===== Overview ===== */}
          <TabsContent value="overview" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(metrics).map(([key, value], i) => (
              <div key={i} className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition">
                <h2 className="font-bold text-lg mb-2">{key.replace(/total/g, "Total ")}</h2>
                <p className="text-2xl text-gray-700">{value}</p>
              </div>
            ))}
          </TabsContent>

          {/* ===== Users ===== */}
          <TabsContent value="users" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-white rounded-lg shadow">
              <h2 className="font-bold text-lg mb-3">Customers</h2>
              <ul>
                {customers.map(c => (
                  <li key={c._id} className="flex justify-between py-2 border-b hover:bg-gray-50 transition">
                    <span>{c.name} ({c.role})</span>
                    <span className={`px-2 rounded ${statusColor(c.status)}`}>{c.status}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-white rounded-lg shadow">
              <h2 className="font-bold text-lg mb-3">Vendors / Technicians</h2>
              <ul>
                {vendors.map(v => (
                  <li key={v._id} className="flex justify-between py-2 border-b hover:bg-gray-50 transition">
                    <span>{v.name}</span>
                    <span className={`px-2 rounded ${statusColor(v.status)}`}>{v.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>

          {/* ===== Verification ===== */}
          <TabsContent value="verification" className="p-4 bg-white rounded-lg shadow">
            <h2 className="font-bold text-lg mb-3">Vendor Verification</h2>
            <ul>
              {vendors.map(v => (
                <li key={v._id} className="flex justify-between py-2 border-b hover:bg-gray-50 transition">
                  <span>{v.name}</span>
                  <div className="flex gap-2">
                    <span className={`px-2 rounded ${statusColor(v.status)}`}>{v.status}</span>
                    {v.status === "pending" && (
                      <button
                        onClick={() => handleVendorApprove(v._id)}
                        className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 transition text-sm"
                      >
                        Approve
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </TabsContent>

          {/* ===== Jobs ===== */}
          <TabsContent value="jobs" className="p-4 bg-white rounded-lg shadow">
            <h2 className="font-bold text-lg mb-3">Jobs</h2>
            <ul>
              {jobs.map(j => (
                <li key={j._id} className="flex justify-between py-2 border-b hover:bg-gray-50 transition">
                  <span>{j.title} ({j.customer} → {j.technician})</span>
                  <span className={`px-2 rounded ${statusColor(j.status)}`}>{j.status}</span>
                </li>
              ))}
            </ul>
          </TabsContent>

          {/* ===== Disputes ===== */}
          <TabsContent value="disputes" className="p-4 bg-white rounded-lg shadow">
            <h2 className="font-bold text-lg mb-3">Disputes</h2>
            <ul>
              {disputes.map(d => (
                <li key={d._id} className="flex justify-between py-2 border-b hover:bg-gray-50 transition">
                  <span>{d.title}</span>
                  <div className="flex gap-2">
                    <span className={`px-2 rounded ${statusColor(d.status)}`}>{d.status}</span>
                    {d.status === "open" && (
                      <button
                        onClick={() => handleDisputeResolve(d._id)}
                        className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 transition text-sm"
                      >
                        Resolve
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </TabsContent>

          {/* ===== Settings ===== */}
          <TabsContent value="settings" className="p-4 bg-white rounded-lg shadow">
            <h2 className="font-bold text-lg mb-3">Admin Settings</h2>
            <form onSubmit={handleAdminUpdate} className="space-y-4">
              <div>
                <label className="block font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={adminInfo.name}
                  onChange={(e) => setAdminInfo({ ...adminInfo, name: e.target.value })}
                  className="border rounded px-2 py-1 w-full"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={adminInfo.email}
                  onChange={(e) => setAdminInfo({ ...adminInfo, email: e.target.value })}
                  className="border rounded px-2 py-1 w-full"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Password</label>
                <input
                  type="password"
                  value={adminInfo.password}
                  onChange={(e) => setAdminInfo({ ...adminInfo, password: e.target.value })}
                  className="border rounded px-2 py-1 w-full"
                  placeholder="Enter new password"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              >
                Save Changes
              </button>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
