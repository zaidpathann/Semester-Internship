import { Link } from 'react-router-dom';

const DEFAULT_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer({
  brandName = 'AirVault',
  brandTo = '/',
  logo = null,
  tagline = 'Serving Guildford and surrounding areas with reliable service.',
  navLinks = DEFAULT_NAV_LINKS,
  companyName = 'AirVault Guildford Pty Ltd',
  abn = 'XX XXX XXX XXX',
  address = 'Guildford, NSW 2161, Australia',
  phone = '(02) 9000 0000',
  email = 'info@airvault.com.au',
  copyrightYear = new Date().getFullYear(),
  className = '',
}) {
  const telHref = `tel:${phone.replace(/[^\d+]/g, '')}`;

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

  return (
    <footer className={`w-full bg-slate-900 text-slate-300 ${className}`.trim()}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12">
          <div>
            <Link
              to={brandTo}
              className="inline-flex items-center gap-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-lg"
            >
              {renderLogo()}
              <span className="text-lg font-bold tracking-tight sm:text-xl">
                {brandName}
              </span>
            </Link>
            {tagline && (
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
                {tagline}
              </p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 transition-colors duration-150 hover:text-white focus:outline-none focus:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Guildford Details
            </h3>
            <address className="mt-4 space-y-2 text-sm not-italic text-slate-400">
              <p className="font-medium text-slate-200">{companyName}</p>
              <p>
                <span className="font-medium text-slate-300">ABN:</span> {abn}
              </p>
              <p>{address}</p>
              {phone && (
                <p>
                  <a
                    href={telHref}
                    className="transition-colors hover:text-white focus:outline-none focus:underline"
                  >
                    {phone}
                  </a>
                </p>
              )}
              {email && (
                <p>
                  <a
                    href={`mailto:${email}`}
                    className="transition-colors hover:text-white focus:outline-none focus:underline"
                  >
                    {email}
                  </a>
                </p>
              )}
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-400 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>
            &copy; {copyrightYear} {companyName}. All rights reserved.
          </p>
          <p className="mt-2 sm:mt-0">
            Guildford, NSW &bull; ABN: {abn}
          </p>
        </div>
      </div>
    </footer>
  );
}
