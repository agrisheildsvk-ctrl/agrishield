import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 px-4 py-16">
      <SEO
        title="404 Page Not Found | Agrishield India"
        description="The requested page could not be found on Agrishield India."
        canonical="https://agrisheild.com/"
        robots="noindex, nofollow"
      />
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-lg border border-gray-100 p-8 sm:p-12 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 text-red-600 font-extrabold text-xs uppercase tracking-wider mb-4">
          Error 404
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
          Page Not Found
        </h1>
        <p className="text-gray-600 mb-8 text-sm sm:text-base leading-relaxed">
          The page you are looking for may have moved or does not exist. Explore our organic crop protection products or farming guides below.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            Go to Homepage
          </Link>
          <Link
            to="/shop"
            className="bg-green-50 hover:bg-green-100 text-primary font-bold px-6 py-3 rounded-xl border border-green-200 transition-colors text-sm"
          >
            Browse Shop
          </Link>
          <Link
            to="/blog"
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            Read Blog Guides
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
