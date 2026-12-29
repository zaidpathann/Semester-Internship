import { useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import { Button, Input, Modal } from '../shared-ui';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsers = () => {
    setLoading(true);
    setError('');
    api
      .listUsers()
      .then((data) => setUsers(data.users || []))
      .catch((err) => setError(err.message || 'Unable to load users.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return users;
    return users.filter(
      (u) =>
        u.name?.toLowerCase().includes(query) ||
        u.email?.toLowerCase().includes(query) ||
        u.role?.toLowerCase().includes(query)
    );
  }, [search, users]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Registered Users
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Fetched from protected endpoint{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              GET /api/admin/users
            </code>
            .
          </p>
        </div>
        <Button label="Refresh" variant="outline" onClick={loadUsers} />
      </div>

      <div className="mt-6 max-w-sm">
        <Input
          name="userSearch"
          placeholder="Search by name, email, or role..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-500">
                    Loading users...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-500">
                    No users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-900">
                      {user.name}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                      {user.email}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          user.role === 'admin'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          user.isActive
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {user.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedUser(user)}
                        className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedUser)}
        onClose={() => setSelectedUser(null)}
        title="User Details"
        footer={<Button label="Close" onClick={() => setSelectedUser(null)} />}
      >
        {selectedUser && (
          <dl className="divide-y divide-slate-200 text-sm">
            <div className="grid grid-cols-3 gap-4 py-2.5">
              <dt className="font-medium text-slate-500">ID</dt>
              <dd className="col-span-2 break-all font-mono text-xs text-slate-800">
                {selectedUser.id}
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-2.5">
              <dt className="font-medium text-slate-500">Name</dt>
              <dd className="col-span-2 text-slate-900">{selectedUser.name}</dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-2.5">
              <dt className="font-medium text-slate-500">Email</dt>
              <dd className="col-span-2 text-slate-900">{selectedUser.email}</dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-2.5">
              <dt className="font-medium text-slate-500">Role</dt>
              <dd className="col-span-2 capitalize text-slate-900">
                {selectedUser.role}
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-2.5">
              <dt className="font-medium text-slate-500">Created</dt>
              <dd className="col-span-2 text-slate-900">
                {selectedUser.createdAt
                  ? new Date(selectedUser.createdAt).toLocaleString()
                  : '—'}
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-2.5">
              <dt className="font-medium text-slate-500">Last Login</dt>
              <dd className="col-span-2 text-slate-900">
                {selectedUser.lastLoginAt
                  ? new Date(selectedUser.lastLoginAt).toLocaleString()
                  : 'Never'}
              </dd>
            </div>
          </dl>
        )}
      </Modal>
    </section>
  );
}
