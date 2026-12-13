"use client";

export default function ContactForm({ supportEmail }: { supportEmail: string }) {
  return (
    <div className="bg-white rounded-xl border border-solid border-accent p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-[#0f172a] mb-6">
        Send us a Message
      </h2>
      <p className="text-[#0f172a]/90 mb-6">
        Fill out the form below and we&apos;ll get back to you as soon as
        possible.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const subject = formData.get("subject") as string;
          const message = formData.get("message") as string;
          const body = `New contact form submission from Herbbo website:\n\nSubject: ${subject}\nMessage: ${message}`;
          window.location.href = `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-sm font-medium text-[#0f172a] mb-1">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            required
            className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#0f172a] mb-1">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            required
            className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#0f172a] mb-1">
            Subject
          </label>
          <input
            type="text"
            name="subject"
            className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#0f172a] mb-1">
            Message
          </label>
          <textarea
            name="message"
            rows={5}
            required
            className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
          ></textarea>
        </div>
        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-secondary transition-colors"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
