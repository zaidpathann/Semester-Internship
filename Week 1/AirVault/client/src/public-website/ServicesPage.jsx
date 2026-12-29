const SERVICES = [
  {
    title: 'Air Conditioning Installation',
    description:
      'Energy-efficient split and ducted systems tailored for Guildford homes and commercial sites.',
  },
  {
    title: 'Preventative Maintenance',
    description:
      'Scheduled servicing, filter cleaning, and performance checks to keep systems running reliably.',
  },
  {
    title: 'Repairs & Diagnostics',
    description:
      'Fast fault finding and transparent quoting for residential and light commercial HVAC units.',
  },
];

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Services
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
        AirVault Guildford offers residential and commercial climate control services
        across Western Sydney.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-900">{service.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
