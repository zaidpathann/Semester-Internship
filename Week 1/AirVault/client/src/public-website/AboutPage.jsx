import { GUILDFORD_DETAILS } from './constants';

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        About AirVault
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
        {GUILDFORD_DETAILS.companyName} serves Guildford, NSW and surrounding suburbs
        with dependable air conditioning solutions and clear customer communication.
      </p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Architecture Summary</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
          <li>
            <strong>Frontend:</strong> React + Vite + Tailwind CSS workspace organized
            into Public Website, User Panel, Web Admin, and Shared UI.
          </li>
          <li>
            <strong>Backend:</strong> Express API with MongoDB (Mongoose), CORS,
            rate limiting, JWT authentication, and a live health check endpoint.
          </li>
          <li>
            <strong>Security:</strong> Password hashing with bcryptjs, role-based
            protected routes, and centralized JSON error handling.
          </li>
        </ul>
      </div>
    </section>
  );
}
