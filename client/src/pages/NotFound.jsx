import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/common/Button';

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
      <div className="w-16 h-16 rounded-2xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center">
        <Activity className="w-8 h-8" />
      </div>
      <h1 className="text-4xl sm:text-5xl font-black font-display text-slate-900">404</h1>
      <h2 className="text-xl font-bold text-slate-800">Page Not Found</h2>
      <p className="text-sm text-slate-600 max-w-md">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="flex gap-3 pt-2">
        <Link to="/">
          <Button variant="primary" size="md" icon={Home}>
            Return Home
          </Button>
        </Link>
        <Link to="/doctors">
          <Button variant="outline" size="md">
            View Doctors
          </Button>
        </Link>
      </div>
    </div>
  );
};
