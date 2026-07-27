export default function HelpPage() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Help & Documentation
      </h1>

      {/* Search */}
      <div className="max-w-2xl mb-8">
        <input
          type="text"
          placeholder="Search help articles..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* FAQ Sections */}
      <div className="max-w-4xl space-y-6">
        {[
          {
            category: "Getting Started",
            articles: [
              "How to create your first pipeline",
              "Understanding genetic algorithms",
              "Basic optimization concepts",
            ],
          },
          {
            category: "Pipeline Management",
            articles: [
              "Creating and editing pipelines",
              "Running optimizations",
              "Monitoring pipeline progress",
              "Exporting results",
            ],
          },
          {
            category: "Advanced Features",
            articles: [
              "Custom algorithm parameters",
              "Batch processing",
              "API integration",
              "Performance tuning",
            ],
          },
          {
            category: "Troubleshooting",
            articles: [
              "Pipeline not running",
              "Performance issues",
              "Data import problems",
              "Account recovery",
            ],
          },
        ].map((section, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gray-50">
              <h2 className="text-xl font-semibold text-gray-900">
                {section.category}
              </h2>
            </div>
            <div className="divide-y divide-gray-200">
              {section.articles.map((article, articleIdx) => (
                <a
                  key={articleIdx}
                  href="#"
                  className="block p-4 hover:bg-blue-50 transition group"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-gray-900 text-base group-hover:text-blue-600 transition">
                      {article}
                    </p>
                    <span className="text-gray-400 group-hover:text-blue-600">
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}

        {/* Contact Support */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Can&apos;t find what you are looking for?
          </h3>
          <p className="text-gray-700 text-base mb-4">
            Our support team is here to help. Contact us for personalized
            assistance.
          </p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}
