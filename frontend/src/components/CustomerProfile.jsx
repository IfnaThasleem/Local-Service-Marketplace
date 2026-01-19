import { useState } from "react";
import { useNavigate } from "react-router-dom";



// src/components/CustomerProfile.jsx
export default function CustomerProfile() {
  // your full profile code

  const navigate = useNavigate();

  const [user] = useState({
  name: "Ifna Thasleem",
  email: "ifna@gmail.com",
});


  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChangePassword = (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    // Later: API call
    alert("Password updated successfully");

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleLogout = () => {
    // Later: clear token/session
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-2xl font-bold mb-6">Profile & Settings</h1>

        {/* Profile Info */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Profile Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">Name</label>
              <input
                type="text"
                value={user.name}
                disabled
                className="w-full mt-1 p-2 border rounded bg-gray-100"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full mt-1 p-2 border rounded bg-gray-100"
              />
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Change Password</h2>

          <form onSubmit={handleChangePassword} className="space-y-4">
            <input
              type="password"
              placeholder="Current Password"
              value={passwordData.currentPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, currentPassword: e.target.value })
              }
              className="w-full p-2 border rounded"
              required
            />

            <input
              type="password"
              placeholder="New Password"
              value={passwordData.newPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, newPassword: e.target.value })
              }
              className="w-full p-2 border rounded"
              required
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={passwordData.confirmPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, confirmPassword: e.target.value })
              }
              className="w-full p-2 border rounded"
              required
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Update Password
            </button>
          </form>
        </div>

        {/* Logout */}
        <div className="text-right">
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}
