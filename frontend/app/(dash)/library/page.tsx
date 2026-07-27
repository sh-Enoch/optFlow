export default function LibraryPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-4xl font-bold text-gray-900">Library</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          New Pipeline
        </button>
      </div>

      {/* Library Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="bg-white rounded-lg shadow hover:shadow-lg transition"
          >
            <div className="h-40 bg-gradient-to-r from-blue-400 to-purple-500 rounded-t-lg" />
            <div className="p-4">
              <h3 className="font-semibold text-gray-900">Pipeline {item}</h3>
              <p className="text-gray-600 text-base mt-1">
                Last modified 2 days ago
              </p>
              <div className="flex gap-2 mt-4">
                <button className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition text-base">
                  Edit
                </button>
                <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition text-base">
                  More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
