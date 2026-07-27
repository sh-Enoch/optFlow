"use client";

import { useAuth } from "@/contexts/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();
  const name = user?.username?.split("@")[0] || "John Doe";
  const email = user?.email || "john@example.com";

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Profile</h1>

      <div className="max-w-2xl">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-linear-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-4xl text-white">👤</span>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{name}</h2>
              <p className="text-gray-600 text-base">{email}</p>
              <p className="text-gray-600 text-base">Member since January 2024</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-3xl font-bold text-blue-600">12</p>
            <p className="text-gray-600 text-base">Pipelines Created</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-3xl font-bold text-green-600">245</p>
            <p className="text-gray-600 text-base">Total Runs</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-3xl font-bold text-purple-600">156h</p>
            <p className="text-gray-600 text-base">Processing Time</p>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-900">
              Recent Activity
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
            {[
              {
                action: "Created pipeline",
                item: "Image Enhancement",
                time: "2 hours ago",
              },
              {
                action: "Completed run",
                item: "Batch Processing",
                time: "5 hours ago",
              },
              {
                action: "Modified pipeline",
                item: "Color Correction",
                time: "1 day ago",
              },
              {
                action: "Created pipeline",
                item: "Resize Optimizer",
                time: "2 days ago",
              },
            ].map((activity, idx) => (
              <div key={idx} className="p-4 hover:bg-gray-50 transition">
                <p className="text-gray-900 font-medium">{activity.action}</p>
                <p className="text-blue-600 text-base">{activity.item}</p>
                <p className="text-gray-600 text-sm mt-1">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
