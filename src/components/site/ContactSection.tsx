import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const PROJECT_TYPES = [
  "Interior Painting",
  "Exterior Painting",
  "Deck or Stairs",
  "Bathroom Remodel",
  "Kitchen Remodel",
  "Finish Carpentry",
  "Other",
];

type Fields = {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Small hand-rolled check keeps a validation library out of the mobile bundle.
function validate(raw: FormData): { data: Fields; errors: Errors } {
  const text = (key: string) => String(raw.get(key) ?? "").trim();
  const data: Fields = {
    name: text("name"),
    phone: text("phone"),
    email: text("email"),
    projectType: text("projectType"),
    message: text("message"),
  };
  const errors: Errors = {};
  if (data.name.length < 2 || data.name.length > 100) errors.name = "Please enter your name";
  if (data.phone.length < 7 || data.phone.length > 30)
    errors.phone = "Please enter a valid phone number";
  if (!EMAIL.test(data.email) || data.email.length > 255)
    errors.email = "Please enter a valid email";
  if (!data.projectType) errors.projectType = "Select a project type";
  if (data.message.length > 1000) errors.message = "Please keep the message under 1000 characters";
  return { data, errors };
}

const fieldClass =
  "mt-2 min-h-13 w-full rounded-[14px] border border-transparent bg-[#f1efea] px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white";
const labelClass = "text-[13px] font-semibold text-ink";

export function ContactSection() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { data, errors: next } = validate(new FormData(event.currentTarget));

    if (Object.keys(next).length > 0) {
      setErrors(next);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("loading");
    const subject = `Free estimate request — ${data.projectType}`;
    const body = [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Project type: ${data.projectType}`,
      "",
      data.message ?? "",
    ].join("\n");

    window.setTimeout(() => {
      window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("success");
    }, 350);
  };

  return (
    <section id="contact" className="scroll-mt-4 px-3 py-3 sm:px-5 sm:py-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-primary px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-40 h-[520px] w-[520px] rounded-full bg-white/10 blur-[120px]"
        />
        <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/75">
              Free estimate
            </p>
            <h2 className="mt-4 max-w-[11ch] text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[0.95]">
              Let&rsquo;s talk about your project.
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-7 text-white/80">
              Tell us what you have in mind. We will follow up to schedule a visit and walk the
              space with you.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[
                { href: BUSINESS.phoneHref, label: "Call", Icon: Phone },
                { href: BUSINESS.smsHref, label: "Text", Icon: MessageCircle },
                { href: `mailto:${BUSINESS.email}`, label: "Email", Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="flex min-h-14 items-center gap-3 rounded-full bg-white/12 px-5 text-[15px] font-semibold ring-1 ring-white/20 transition-colors hover:bg-white hover:text-primary"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>

            <ul className="mt-8 grid gap-3 text-[14px] text-white/80">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </li>
              <li className="flex items-center gap-3 break-all">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {BUSINESS.email}
              </li>
              <li className="flex items-center gap-3">
                <Clock3 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {BUSINESS.hours}
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {BUSINESS.area}
              </li>
            </ul>
          </div>

          <div className="rounded-[26px] bg-white p-6 text-ink shadow-float sm:p-10">
            {status === "success" ? (
              <div className="py-14 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="display mt-6 text-[1.8rem] leading-tight">
                  Your email draft is ready.
                </p>
                <p className="mx-auto mt-4 max-w-sm text-[15px] leading-6 text-muted-foreground">
                  Send it from your email app, or call us at{" "}
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold text-primary underline underline-offset-4"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 min-h-12 rounded-full bg-ink px-6 text-[14px] font-semibold text-white"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <p className="display text-[1.7rem] leading-tight">Request a free estimate</p>
                <p className="mt-2 text-[14px] text-muted-foreground">
                  Opens a ready-to-send email to {BUSINESS.email}.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Name" error={errors.name}>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      className={fieldClass}
                      aria-invalid={Boolean(errors.name)}
                    />
                  </Field>
                  <Field id="phone" label="Phone" error={errors.phone}>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className={fieldClass}
                      aria-invalid={Boolean(errors.phone)}
                    />
                  </Field>
                  <Field id="email" label="Email" error={errors.email}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={fieldClass}
                      aria-invalid={Boolean(errors.email)}
                    />
                  </Field>
                  <Field id="projectType" label="Project type" error={errors.projectType}>
                    <select
                      id="projectType"
                      name="projectType"
                      defaultValue=""
                      className={fieldClass}
                      aria-invalid={Boolean(errors.projectType)}
                    >
                      <option value="" disabled>
                        Select one
                      </option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="mt-5">
                  <label className={labelClass} htmlFor="message">
                    Project details{" "}
                    <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className={`${fieldClass} resize-none`}
                    placeholder="Rooms, surfaces, town, and when you would like to start."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group mt-7 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-ink px-6 text-[15px] font-semibold text-white transition-colors hover:bg-primary disabled:opacity-60"
                >
                  {status === "loading" ? "Preparing your request…" : "Send my request"}
                  {status !== "loading" && (
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:rotate-45"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      {children}
      {error && <p className="mt-2 text-[12px] font-semibold text-destructive">{error}</p>}
    </div>
  );
}
