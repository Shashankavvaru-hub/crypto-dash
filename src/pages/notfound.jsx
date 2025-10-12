import React from "react";
import { Link } from "react-router-dom";
const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100">
      <h1 className="text-7xl font-bold mb-4">404</h1>
      <p className="text-xl mb-8">
        Oops! The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="px-6 py-3 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-all duration-200 shadow-md"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
