import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";

import { siteContact } from "@/lib/crestview-content";
import { Button } from "@/components/ui/button";

type EmailDraft = { href: string; kind: "inquiry" | "consultation" };

function encodeDraft(recipient: string, subject: string, lines: string[]) {
  const body = lines.join("\n");
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function DraftNotice({ draft }: { draft: EmailDraft | null }) {
  if (!draft) return null;
  return (
    <div role="status" className="mt-5 border border-brand-gold bg-brand-soft p-4">
      <p className="font-semibold text-foreground">Your email draft is ready.</p>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">
        This website has not sent or saved your message. Send it from your email app when you’re ready.
      </p>
      <Button asChild variant="gold" className="mt-4">
        <a href={draft.href}><Mail aria-hidden="true" /> Open email draft <ArrowUpRight aria-hidden="true" /></a>
      </Button>
    </div>
  );
}

const serviceOptions = [
  "Residential Sales & Acquisitions",
  "Commercial Real Estate & Leasing",
  "Property Development & Advisory",
  "Asset & Property Management",
  "General Inquiry",
] as const;

export function ContactForm() {
  const [draft, setDraft] = useState<EmailDraft | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const subject = String(formData.get("subject") ?? "");
    const service = String(formData.get("service") ?? "");
    const message = String(formData.get("message") ?? "");
    const href = encodeDraft(siteContact.generalEmail, subject, [
      `Full name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Service of interest: ${service}`,
      "",
      message,
    ]);
    setDraft({ href, kind: "inquiry" });
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit} onChange={() => setDraft(null)}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-label">Full Name<input className="field-control mt-2" autoComplete="name" name="name" required /></label>
        <label className="form-label">Email Address<input className="field-control mt-2" type="email" autoComplete="email" name="email" required /></label>
        <label className="form-label">Phone Number<input className="field-control mt-2" type="tel" autoComplete="tel" name="phone" required /></label>
        <label className="form-label">Subject<input className="field-control mt-2" name="subject" required /></label>
      </div>
      <label className="form-label block">
        Service of Interest
        <select className="field-control mt-2" name="service" defaultValue="" required>
          <option value="" disabled>Choose a service</option>
          {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </label>
      <label className="form-label block">
        Message
        <textarea className="field-control mt-2 min-h-36 resize-y" name="message" required />
      </label>
      <p className="text-xs leading-5 text-muted-foreground">Your details stay in this browser until you choose to open and send the email draft. This form is not connected to a delivery service.</p>
      <Button variant="gold" size="lg" type="submit">Prepare enquiry <ArrowUpRight aria-hidden="true" /></Button>
      <DraftNotice draft={draft} />
    </form>
  );
}

export function ConsultationForm() {
  const [draft, setDraft] = useState<EmailDraft | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const date = String(formData.get("date") ?? "");
    const time = String(formData.get("time") ?? "");
    const type = String(formData.get("type") ?? "");
    const notes = String(formData.get("notes") ?? "");
    const href = encodeDraft(siteContact.advisoryEmail, "Private consultation request", [
      `Full name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Preferred consultation date: ${date}`,
      `Preferred time: ${time}`,
      `Consultation type: ${type}`,
      "",
      `Additional information: ${notes}`,
    ]);
    setDraft({ href, kind: "consultation" });
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit} onChange={() => setDraft(null)}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-label">Full Name<input className="field-control mt-2" autoComplete="name" name="name" required /></label>
        <label className="form-label">Email Address<input className="field-control mt-2" type="email" autoComplete="email" name="email" required /></label>
        <label className="form-label">Phone Number<input className="field-control mt-2" type="tel" autoComplete="tel" name="phone" required /></label>
        <label className="form-label">Preferred Consultation Date<input className="field-control mt-2" type="date" name="date" required /></label>
        <label className="form-label">Preferred Time<input className="field-control mt-2" type="time" name="time" required /></label>
        <label className="form-label">
          Type of Consultation
          <select className="field-control mt-2" name="type" defaultValue="" required>
            <option value="" disabled>Choose a consultation</option>
            <option>Private property viewing</option>
            <option>Property valuation request</option>
            <option>Buying, selling or leasing advice</option>
            <option>Development or investment advisory</option>
            <option>General consultation</option>
          </select>
        </label>
      </div>
      <label className="form-label block">
        Additional Information
        <textarea className="field-control mt-2 min-h-28 resize-y" name="notes" />
      </label>
      <p className="text-xs leading-5 text-muted-foreground">A preferred date and time are requests only, not a confirmed appointment. Your details are not sent or saved by this website.</p>
      <Button variant="gold" size="lg" type="submit">Prepare request <ArrowUpRight aria-hidden="true" /></Button>
      <DraftNotice draft={draft} />
    </form>
  );
}