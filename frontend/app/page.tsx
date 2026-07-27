import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

function LandingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 h-125 w-125 -translate-x-1/2 rounded-full bg-amber-100 blur-3xl opacity-40" />
        <div className="absolute bottom-0 right-0 h-75 w-75 rounded-full bg-orange-100 blur-3xl opacity-30" />
      </div>
      <div className="max-w-4xl mx-auto text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="w-12 h-12 bg-white rounded-xl shadow-md border border-gray-100 flex items-center justify-center">
            <Sparkles size={28} className="text-amber-500" />
          </div>
          <span className="text-3xl font-bold text-gray-900 tracking-tight">
            OptiFlow
          </span>
        </div>
        {/* Hero Content */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Make your images
          <br />
          <span className="bg-clip-text text-amber-400 font-semibold">
            lightning fast
          </span>
        </h1>

        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Automatically compress and optimize your images for the web. Upload
          once, get perfectly optimized files that load 3x faster.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/register"
            className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all hover:scale-105 font-medium shadow-lg"
          >
            Sign up for free
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-all font-medium"
          >
            Log in
          </Link>
        </div>

        <p className="text-sm text-gray-500 mt-8">
          We value your optimization needs, let us make your images faster and
          more efficient. No credit card required.
        </p>
      </div>
    </div>
  );
}

export default LandingPage;
