import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Footer, Header, StickyCallButton } from '../shared-ui';
import { GUILDFORD_DETAILS, PUBLIC_NAV_LINKS } from './constants';

export default function PublicLayout() {
  const { isAuthenticated, isAdmin, logout } = useAuth();

  const renderActions = (closeMenu) => {
    if (isAuthenticated) {
      return (
        <>
          <Link
            to={isAdmin ? '/admin' : '/dashboard'}
            onClick={closeMenu}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            {isAdmin ? 'Admin Panel' : 'User Panel'}
          </Link>
          <button
            type="button"
            onClick={() => {
              closeMenu?.();
              logout();
            }}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Logout
          </button>
        </>
      );
    }

    return (
      <>
        <Link
          to="/login"
          onClick={closeMenu}
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Login
        </Link>
        <Link
          to="/register"
          onClick={closeMenu}
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          Register
        </Link>
      </>
    );
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        brandName="AirVault"
        navLinks={PUBLIC_NAV_LINKS}
        actions={renderActions()}
        mobileActions={renderActions}
      />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer
        brandName="AirVault"
        navLinks={[
          ...PUBLIC_NAV_LINKS,
          { label: 'Login', to: '/login' },
          { label: 'Register', to: '/register' },
        ]}
        {...GUILDFORD_DETAILS}
      />

      <StickyCallButton phone={GUILDFORD_DETAILS.phone} label="Call Now" />
    </div>
  );
}
