import { useState } from 'react';
import { Button, Input, Modal } from '../shared-ui';
import { GUILDFORD_DETAILS } from './constants';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setShowConfirm(true);
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Contact &amp; Quote Request
      </h1>
      <p className="mt-2 text-sm text-slate-600 sm:text-base">
        Reach out to {GUILDFORD_DETAILS.companyName} at {GUILDFORD_DETAILS.phone} or
        submit a quick inquiry below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Full Name"
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
        </div>
        <Input
          label="How can we help?"
          name="message"
          placeholder="Tell us about your project or service request"
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          required
        />
        <Button type="submit" label="Preview Request" />
      </form>

      <Modal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        title="Inquiry Preview"
        footer={
          <Button
            label="Done"
            onClick={() => {
              setShowConfirm(false);
              setForm({ name: '', email: '', message: '' });
            }}
          />
        }
      >
        <p className="text-slate-600">
          This preview demonstrates the shared Input, Button, and Modal components.
        </p>
        <div className="mt-4 space-y-1 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
          <p>
            <strong>Name:</strong> {form.name}
          </p>
          <p>
            <strong>Email:</strong> {form.email}
          </p>
          <p>
            <strong>Message:</strong> {form.message}
          </p>
        </div>
      </Modal>
    </section>
  );
}
