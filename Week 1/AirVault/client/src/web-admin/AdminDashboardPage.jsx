import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export default function AdminDashboardPage() {
  const [health, setHealth] = useState(null);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    Promise.all([api.health(), api.listUsers()])
      .then(([healthData, usersData]) => {
        if (!active) return;
        setHealth(healthData);
        setUsers(usersData.users || []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load admin overview.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const adminCount = users.filter((u) => u.role === 'admin').length;
  const activeCount = users.filter((u) => u.isActive).length;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Web Admin Overview
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Live backend health, MongoDB status, and registered account summary.
          </p>
        </div>
        <Link
          to="/admin/users"
          className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Manage Users
        </Link>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {loading ? (
        <p className="mt-8 text-sm text-slate-500">Loading admin metrics...</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              API Status
            </p>
            <p className="mt-2 text-2xl font-bold uppercase text-emerald-600">
              {health?.status || '—'}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Uptime: {health?.uptimeSeconds ?? 0}s
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              MongoDB
            </p>
            <p
              className={`mt-2 text-2xl font-bold capitalize ${
                health?.database?.connected ? 'text-emerald-600' : 'text-red-600'
              }`}
            >
              {health?.database?.state || 'unknown'}
            </p>
            <p className="mt-1 text-xs text-slate-500">Mongoose connection</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Total Users
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{users.length}</p>
            <p className="mt-1 text-xs text-slate-500">{activeCount} active</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Admins
            </p>
            <p className="mt-2 text-2xl font-bold text-blue-600">{adminCount}</p>
            <p className="mt-1 text-xs text-slate-500">Role-based access</p>
          </div>
        </div>
      )}
    </section>
  );
}
