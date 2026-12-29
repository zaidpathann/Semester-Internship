import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Footer, Header } from '../shared-ui';
import { GUILDFORD_DETAILS } from '../public-website/constants';

export default function UserLayout() {
  const { isAdmin, logout } = useAuth();

  const navLinks = [
    { label: 'Dashboard', to: '/dashboard', end: true },
    { label: 'Profile', to: '/dashboard/profile' },
    { label: 'Public Site', to: '/', end: true },
    ...(isAdmin ? [{ label: 'Web Admin', to: '/admin' }] : []),
  ];

  const renderActions = (closeMenu) => (
    <>
      {isAdmin && (
        <Link
          to="/admin"
          onClick={closeMenu}
          className="inline-flex items-center justify-center rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
        >
          Admin
        </Link>
      )}
      <Button
        label="Logout"
        variant="outline"
        onClick={() => {
          closeMenu?.();
          logout();
        }}
      />
    </>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        brandName="AirVault"
        brandBadge="User Panel"
        brandTo="/dashboard"
        navLinks={navLinks}
        actions={renderActions()}
        mobileActions={renderActions}
      />

      <main className="flex-1 bg-slate-50">
        <Outlet />
      </main>

      <Footer
        brandName="AirVault"
        navLinks={navLinks}
        {...GUILDFORD_DETAILS}
      />
    </div>
  );
}
