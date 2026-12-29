import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button, Modal } from '../shared-ui';

export default function UserProfilePage() {
  const { user, refreshUser, logout } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    setMessage('');
    const updated = await refreshUser();
    setRefreshing(false);
    setMessage(
      updated
        ? 'Profile synced from /api/auth/me.'
        : 'Could not refresh profile. Please sign in again.'
    );
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Your Profile</h1>
            <p className="mt-1 text-sm text-slate-600">
              Account data returned directly from MongoDB via{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                GET /api/auth/me
              </code>
              .
            </p>
          </div>
          <Button
            label={refreshing ? 'Refreshing...' : 'Refresh Profile'}
            variant="outline"
            loading={refreshing}
            onClick={handleRefresh}
          />
        </div>

        {message && (
          <p className="mt-4 rounded-lg bg-blue-50 px-4 py-2.5 text-sm text-blue-800">
            {message}
          </p>
        )}

        <dl className="mt-6 divide-y divide-slate-200 text-sm">
          <div className="grid grid-cols-3 gap-4 py-3">
            <dt className="font-medium text-slate-500">Full Name</dt>
            <dd className="col-span-2 text-slate-900">{user?.name}</dd>
          </div>
          <div className="grid grid-cols-3 gap-4 py-3">
            <dt className="font-medium text-slate-500">Email</dt>
            <dd className="col-span-2 text-slate-900">{user?.email}</dd>
          </div>
          <div className="grid grid-cols-3 gap-4 py-3">
            <dt className="font-medium text-slate-500">Role</dt>
            <dd className="col-span-2 capitalize text-slate-900">{user?.role}</dd>
          </div>
          <div className="grid grid-cols-3 gap-4 py-3">
            <dt className="font-medium text-slate-500">Joined</dt>
            <dd className="col-span-2 text-slate-900">
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleString()
                : '—'}
            </dd>
          </div>
          <div className="grid grid-cols-3 gap-4 py-3">
            <dt className="font-medium text-slate-500">Last Login</dt>
            <dd className="col-span-2 text-slate-900">
              {user?.lastLoginAt
                ? new Date(user.lastLoginAt).toLocaleString()
                : 'Current session'}
            </dd>
          </div>
        </dl>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <Button
            label="Sign Out"
            variant="danger"
            onClick={() => setConfirmLogoutOpen(true)}
          />
        </div>
      </div>

      <Modal
        isOpen={confirmLogoutOpen}
        onClose={() => setConfirmLogoutOpen(false)}
        title="Confirm Sign Out"
        footer={
          <>
            <Button
              label="Cancel"
              variant="outline"
              onClick={() => setConfirmLogoutOpen(false)}
            />
            <Button
              label="Sign Out"
              variant="danger"
              onClick={() => {
                setConfirmLogoutOpen(false);
                logout();
              }}
            />
          </>
        }
      >
        <p>Are you sure you want to sign out of your AirVault session?</p>
      </Modal>
    </section>
  );
}
