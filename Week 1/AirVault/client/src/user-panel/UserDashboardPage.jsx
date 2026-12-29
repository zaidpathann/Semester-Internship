import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function UserDashboardPage() {
  const { user } = useAuth();
  const [health, setHealth] = useState(null);
  const [healthError, setHealthError] = useState('');

  useEffect(() => {
    let active = true;
    api
      .health()
      .then((data) => {
        if (active) setHealth(data);
      })
      .catch((error) => {
        if (active) setHealthError(error.message);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Welcome back, {user?.name}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          You are signed in to the protected AirVault User Panel.
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Account Role
          </p>
          <p className="mt-2 text-2xl font-bold capitalize text-slate-900">
            {user?.role}
          </p>
          <p className="mt-1 text-sm text-slate-600">{user?.email}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Account Status
          </p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {user?.isActive ? 'Active' : 'Inactive'}
          </p>
          <p className="mt-1 text-sm text-slate-600">JWT session verified</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Backend Health
          </p>
          {healthError ? (
            <p className="mt-2 text-sm font-medium text-red-600">{healthError}</p>
          ) : health ? (
            <>
              <p className="mt-2 text-2xl font-bold uppercase text-emerald-600">
                {health.status}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Database: {health.database?.state}
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-slate-500">Checking server...</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/dashboard/profile"
          className="inline-flex items-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          View Profile Details
        </Link>
        <Link
          to="/"
          className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Back to Public Website
        </Link>
      </div>
    </section>
  );
}
