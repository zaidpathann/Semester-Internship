import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Button from './Button';

const DEFAULT_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Header({
  brandName = 'AirVault',
  brandBadge = null,
  brandTo = '/',
  logo = null,
  navLinks = DEFAULT_NAV_LINKS,
  ctaLabel = 'Get a Quote',
  ctaTo = '/contact',
  onCtaClick,
  actions = null,
  mobileActions = null,
  className = '',
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const renderLogo = () => {
    if (typeof logo === 'string') {
      return (
        <img
          src={logo}
          alt={brandName}
          className="h-9 w-auto object-contain"
        />
      );
    }

    if (logo) {
      return logo;
    }

    return (
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-base font-bold text-white">
        {brandName.charAt(0).toUpperCase()}
      </span>
    );
  };

  const renderCta = (mobile = false) => {
    if (!ctaLabel) return null;

    if (onCtaClick) {
      return (
        <Button
          label={ctaLabel}
          fullWidth={mobile}
          onClick={() => {
            closeMenu();
            onCtaClick();
          }}
        />
      );
    }

    return (
      <Link
        to={ctaTo}
        onClick={closeMenu}
        className={`inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:bg-blue-800 sm:text-base ${
          mobile ? 'w-full' : ''
        }`.trim()}
      >
        {ctaLabel}
      </Link>
    );
  };

  return (
    <header
      className={`sticky top-0 z-30 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm ${className}`.trim()}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to={brandTo}
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2.5 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {renderLogo()}
          <span className="text-lg font-bold tracking-tight sm:text-xl">
            {brandName}
          </span>
          {brandBadge && (
            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
              {brandBadge}
            </span>
          )}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={Boolean(link.end ?? link.to === '/')}
              className={({ isActive }) =>
                `rounded text-sm font-medium transition-colors duration-150 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  isActive ? 'text-blue-600' : 'text-slate-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {actions ?? renderCta(false)}
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 md:hidden"
        >
          {isMenuOpen ? (
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 pb-4 pt-3 shadow-md md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={Boolean(link.end ?? link.to === '/')}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-base font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2">
            {mobileActions ? mobileActions(closeMenu) : actions ?? renderCta(true)}
          </div>
        </nav>
      )}
    </header>
  );
}
