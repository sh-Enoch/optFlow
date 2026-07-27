export default function SettingsPage() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Settings</h1>

      <div className="max-w-2xl space-y-6">
        {/* Account Settings */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-900">
              Account Settings
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your Name"
              />
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-900">Preferences</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-base font-medium text-gray-700">
                Dark Mode
              </label>
              <input type="checkbox" className="w-5 h-5 cursor-pointer" />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-base font-medium text-gray-700">
                Email Notifications
              </label>
              <input
                type="checkbox"
                className="w-5 h-5 cursor-pointer"
                defaultChecked
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-base font-medium text-gray-700">
                Auto-save
              </label>
              <input
                type="checkbox"
                className="w-5 h-5 cursor-pointer"
                defaultChecked
              />
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-lg shadow border border-red-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-red-600">Danger Zone</h2>
          </div>
          <div className="p-6">
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              Delete Account
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex gap-3">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Save Changes
          </button>
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
