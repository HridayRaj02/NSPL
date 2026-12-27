import { useState } from "react";
import { Link } from "react-router-dom";

const contactDetails = [
  ["Address", "C-35, Hansa Tower, Lal Kothi Shopping Centre, Tonk Road, Jaipur – 302015"],
  ["Phone", "+91 99290 17035"],
  ["Mobile", "+91 97834 60800"],
  ["Email", "neurosharp@gmail.com"],
  ["Working Hours", "Mon–Sat, 9:00am – 7:00pm"],
];

function ContactUs() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
          <Link to="/" className="transition hover:text-[#cf2e24]">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-slate-700">Contact Us</span>
        </nav>

        <header className="mb-12 text-center">
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-[#cf2e24]">We are here to help</p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Contact Us</h1>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#cf2e24]" />
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">Have a question about a course or your career path? Get in touch with our team.</p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="rounded-2xl bg-[#cf2e24] p-7 text-white shadow-lg sm:p-9">
            <h2 className="text-3xl font-bold">Contact Info</h2>
            <div className="mt-8 space-y-7">
              {contactDetails.map(([label, value]) => (
                <div key={label}>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/70">{label}</h3>
                  <p className="mt-2 text-lg leading-7">{value}</p>
                </div>
              ))}
            </div>
          </aside>

          <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-9">
            <h2 className="text-3xl font-bold text-slate-900">Get in Touch With Us!</h2>
            <p className="mt-3 text-slate-600">Fill in your details and our team will contact you soon.</p>

            {sent && (
              <p role="status" className="mt-5 rounded-lg bg-emerald-50 px-4 py-3 font-medium text-emerald-800">
                Thanks for reaching out. We will get back to you shortly.
              </p>
            )}

            <form className="mt-7 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Name *
                <input required name="name" placeholder="Your name" className="rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-[#cf2e24] focus:ring-2 focus:ring-[#cf2e24]/20" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Email *
                <input required type="email" name="email" placeholder="you@example.com" className="rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-[#cf2e24] focus:ring-2 focus:ring-[#cf2e24]/20" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Phone *
                <input required type="tel" name="phone" placeholder="Your phone number" className="rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-[#cf2e24] focus:ring-2 focus:ring-[#cf2e24]/20" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Subject *
                <input required name="subject" placeholder="How can we help?" className="rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-[#cf2e24] focus:ring-2 focus:ring-[#cf2e24]/20" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700 sm:col-span-2">
                Message
                <textarea name="message" rows="5" placeholder="Write your message" className="resize-y rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-[#cf2e24] focus:ring-2 focus:ring-[#cf2e24]/20" />
              </label>
              <button type="submit" className="w-fit rounded-lg bg-[#cf2e24] px-6 py-3 font-semibold text-white transition hover:bg-[#ad241c] sm:col-span-2">Send Message</button>
            </form>
          </div>
        </div>

        <iframe
          title="Neurosharp Jaipur location"
          src="https://www.google.com/maps?q=C-35,+Hansa+Tower,+Lal+Kothi+Shopping+Centre,+Tonk+Road,+Jaipur&output=embed"
          className="mt-12 h-80 w-full rounded-2xl border-0 shadow-sm sm:h-105"
          loading="lazy"
        />
      </div>
    </section>
  );
}

export default ContactUs;
