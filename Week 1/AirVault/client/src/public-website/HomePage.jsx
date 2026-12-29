import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Input, Modal } from '../shared-ui';

const WORKSPACE_AREAS = [
  {
    title: 'Public Website',
    description:
      'Marketing pages, service information, contact inquiry flow, and login/registration entry points.',
    to: '/services',
    action: 'Explore Pages',
  },
  {
    title: 'User Panel',
    description:
      'Protected member workspace displaying authenticated account details, session status, and API health.',
    to: '/dashboard',
    action: 'Open User Panel',
  },
  {
    title: 'Web Admin',
    description:
      'Role-protected admin workspace with live database health metrics and registered user management.',
    to: '/admin',
    action: 'Open Web Admin',
  },
];

export default function HomePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
          AirVault Setup &amp; Authentication
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Unified React Workspace &amp; Secure MERN Auth
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Built with modular shared UI components (Header, Footer, Button, Input, Modal)
          powering the Public Website, User Panel, and Web Admin — backed by Express,
          MongoDB, CORS, rate limiting, and JWT authentication.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/register"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 sm:text-base"
          >
            Create Account
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 sm:text-base"
          >
            Sign In
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Workspace Areas
        </h2>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {WORKSPACE_AREAS.map((area) => (
            <div
              key={area.title}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{area.description}</p>
              </div>
              <Link
                to={area.to}
                className="mt-5 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                {area.action} &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Shared UI Components Preview
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Task 1 reusable Tailwind components imported from{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
            src/shared-ui
          </code>
          .
        </p>

        <div className="mt-4 grid gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2">
          <Input
            label="Full Name"
            name="previewName"
            placeholder="Enter your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
          <Input
            label="Email Address"
            name="previewEmail"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <Button label="Open Modal" onClick={() => setIsModalOpen(true)} />
            <Button
              label="Secondary Action"
              variant="outline"
              onClick={() => {
                setName('');
                setEmail('');
              }}
            />
            <Button label="Disabled" disabled />
          </div>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Shared Modal Component"
          footer={<Button label="Close" onClick={() => setIsModalOpen(false)} />}
        >
          <p>
            This modal is reused across the public site, user panel, and web admin.
            It closes on Escape, backdrop click, or button click.
          </p>
          {(name || email) && (
            <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
              {name && <p>Name: {name}</p>}
              {email && <p>Email: {email}</p>}
            </div>
          )}
        </Modal>
      </section>
    </div>
  );
}
