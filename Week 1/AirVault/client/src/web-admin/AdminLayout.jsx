import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Footer, Header } from '../shared-ui';
import { GUILDFORD_DETAILS } from '../public-website/constants';

const ADMIN_NAV_LINKS = [
  { label: 'Overview', to: '/admin', end: true },
  { label: 'Users', to: '/admin/users' },
  { label: 'User Panel', to: '/dashboard', end: true },
  { label: 'Public Site', to: '/', end: true },
];

export default function AdminLayout() {
  const { logout } = useAuth();

  const renderActions = (closeMenu) => (
    <Button
      label="Logout"
      variant="outline"
      onClick={() => {
        closeMenu?.();
        logout();
      }}
    />
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        brandName="AirVault"
        brandBadge="Web Admin"
        brandTo="/admin"
        navLinks={ADMIN_NAV_LINKS}
        actions={renderActions()}
        mobileActions={renderActions}
      />

      <main className="flex-1 bg-slate-50">
        <Outlet />
      </main>

      <Footer
        brandName="AirVault"
        navLinks={ADMIN_NAV_LINKS}
        {...GUILDFORD_DETAILS}
      />
    </div>
  );
}
