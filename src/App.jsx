import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  const nav = [
    { id: "features", label: "Features" },
    { id: "pricing", label: "Pricing" },
    { id: "testimonials", label: "Testimonials" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" },
  ];

  const features = [
    {
      title: "Lorem 1",
      desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cum, atque.",
    },
    {
      title: "Lorem 2",
      desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cum, atque.",
    },
    {
      title: "Lorem 3",
      desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cum, atque.",
    },
  ];

  const tiers = [
    {
      name: "Free",
      price: "Rs 0",
      period: "/mo",
      features: ["1 project", "Basic analytics", "Community support"],
      cta: "Get Started",
      highlight: false,
    },
    {
      name: "Pro",
      price: "Rs 199",
      period: "/mo",
      features: ["Unlimited projects", "Email reports", "Priority support"],
      cta: "Start Pro",
      highlight: true,
    },
    {
      name: "Unlimited",
      price: "Rs 499",
      period: "/mo",
      features: ["Team seats", "SSO & Roles", "SLA & audit logs"],
      cta: "Contact Sales",
      highlight: false,
    },
  ];

  const testimonials = [
    {
      quote: "Very Good",
      author: "Parth Ahuja",
      role: "User",
    },
    {
      quote: "Very Good",
      author: "Raj",
      role: "User",
    },
    {
      quote: "Very Good",
      author: "Rahul",
      role: "User",
    },
  ];

  const faqs = [
    {
      q: "Question 1",
      a: "Yes",
    },
    {
      q: "Question 2",
      a: "Yes",
    },
    {
      q: "Question 3",
      a: "Yes",
    },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpen(false);
    }
  };

  return (
    <div className="scroll-smooth bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-800">
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/60 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <a
            href="#hero"
            className="flex items-center gap-2"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("hero");
            }}
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 shadow text-white font-bold">
              O
            </span>
            <span className="font-semibold">OptiGrit</span>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(n.id);
                }}
                className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("pricing");
              }}
              className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:shadow"
            >
              Get Started
            </a>
          </nav>

          <button
            aria-label="Toggle menu"
            className="md:hidden rounded-xl border border-slate-300 p-2"
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-7xl px-4 py-3 grid gap-2">
              {nav.map((n) => (
                <button
                  key={n.id}
                  onClick={() => scrollTo(n.id)}
                  className="text-left rounded-xl px-3 py-2 hover:bg-slate-50"
                >
                  {n.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo("pricing")}
                className="rounded-xl bg-slate-900 px-3 py-2 text-white"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      <section id="hero" className="relative isolate">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 pt-16 md:grid-cols-2 md:px-6 md:pt-24">
          <div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              OptiGrit Landing Page By Parth Ahuja
            </h1>
            <p className="mt-4 text-slate-600">
              Hoping to build multiple of these for OptiGrit {`:)`}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("pricing");
                }}
                className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-white shadow hover:shadow-md"
              >
                Start free
              </a>
              <a
                href="#features"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("features");
                }}
                className="inline-flex items-center justify-center rounded-2xl border px-5 py-3 text-slate-700 hover:bg-slate-50"
              >
                See features
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl border bg-white p-4 shadow-xl">
              <img
                src="https://www.shutterstock.com/shutterstock/photos/2241902509/display_1500/stock-photo-digital-technology-internet-network-connection-big-data-digital-marketing-iot-internet-of-things-2241902509.jpg"
                alt="Hero Image"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              What you get
            </h2>
            <p className="mt-3 text-slate-600">
              Everything you need to launch and iterate quickly.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-3xl border bg-white p-6 shadow-sm"
              >
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-1 text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="pricing"
        className="bg-gradient-to-b from-white to-slate-50 py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Pricing
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-3xl border bg-white p-6 shadow-sm ${tier.highlight ? "border-indigo-500" : ""}`}
              >
                <h3 className="text-lg font-semibold">{tier.name}</h3>
                <p className="mt-2 text-3xl font-bold">
                  {tier.price}
                  <span className="text-base font-normal">{tier.period}</span>
                </p>
                <ul className="mt-4 text-sm text-slate-600 space-y-2">
                  {tier.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
                <button className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-2 text-white">
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            What people say
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.author}
                className="rounded-3xl border bg-white p-6 shadow-sm"
              >
                <p className="text-slate-600">“{t.quote}”</p>
                <p className="mt-4 font-semibold">{t.author}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-center">
            FAQ
          </h2>
          <div className="mt-8 space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className="rounded-2xl border bg-white p-4">
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="flex w-full justify-between text-left font-medium"
                >
                  {f.q}
                  <span>{faqOpen === i ? "-" : "+"}</span>
                </button>
                {faqOpen === i && <p className="mt-2 text-slate-600">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="bg-gradient-to-b from-slate-50 to-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-xl px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Get in touch
          </h2>
          <form className="mt-8 space-y-4 text-left">
            <input
              type="text"
              placeholder="Name"
              className="w-full rounded-xl border px-4 py-3"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-xl border px-4 py-3"
            />
            <textarea
              placeholder="Message"
              rows="4"
              className="w-full rounded-xl border px-4 py-3"
            ></textarea>
            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white"
            >
              Send
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 flex flex-col md:flex-row justify-between items-center text-slate-600">
          <p>
            &copy; {new Date().getFullYear()} OptiGrit. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-900">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-900">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
