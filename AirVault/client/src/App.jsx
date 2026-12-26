import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import {
  Header,
  Footer,
  StickyCallButton,
  Button,
  Input,
  Modal,
} from './components';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const GUILDFORD_DETAILS = {
  companyName: 'AirVault Guildford Pty Ltd',
  abn: 'XX XXX XXX XXX',
  address: 'Guildford, NSW 2161, Australia',
  phone: '(02) 9000 0000',
  email: 'info@airvault.com.au',
};

function ComponentsPreview() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Common Layout Components
      </h1>
      <p className="mt-2 text-sm text-slate-600 sm:text-base">
        Shared Tailwind CSS components rendered across mobile and desktop.
      </p>

      <div className="mt-8 grid gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2">
        <Input
          label="Full Name"
          name="fullName"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <Button label="Open Modal" onClick={() => setIsModalOpen(true)} />
          <Button label="Disabled Button" disabled />
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Sample Modal"
        footer={<Button label="Close" onClick={() => setIsModalOpen(false)} />}
      >
        <p>
          This modal renders with responsive Tailwind styles and closes on
          Escape, backdrop click, or button click.
        </p>
        {(name || email) && (
          <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
            {name && <p>Name: {name}</p>}
            {email && <p>Email: {email}</p>}
          </div>
        )}
      </Modal>
    </section>
  );
}

function SimplePage({ title }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h1>
      <p className="mt-2 text-sm text-slate-600 sm:text-base">
        Route rendered inside the shared Header, Footer, and StickyCallButton
        layout.
      </p>
    </section>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header
        brandName="AirVault"
        navLinks={NAV_LINKS}
        ctaLabel="Get a Quote"
        ctaTo="/contact"
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<ComponentsPreview />} />
          <Route path="/services" element={<SimplePage title="Services" />} />
          <Route path="/about" element={<SimplePage title="About" />} />
          <Route path="/contact" element={<SimplePage title="Contact" />} />
        </Routes>
      </main>

      <Footer
        brandName="AirVault"
        navLinks={NAV_LINKS}
        {...GUILDFORD_DETAILS}
      />

      <StickyCallButton phone={GUILDFORD_DETAILS.phone} label="Call Now" />
    </div>
  );
}
