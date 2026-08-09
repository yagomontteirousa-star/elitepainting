import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { z } from "zod";
import { BUSINESS } from "@/lib/business";
import { Reveal } from "./Reveal";

const PROJECT_TYPES = [
  "Interior Painting",
  "Exterior Painting",
  "Wood Finishing & Carpentry",
  "Repairs & Prep",
  "Commercial Project",
  "Other",
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(30),
  email: z.string().trim().email("Please enter a valid email").max(255),
  projectType: z.string().min(1, "Select a project type"),
  message: z.string().trim().max(1000).optional(),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const fieldClass =
  "mt-2 min-h-13 w-full rounded-[15px] border border-transparent bg-sand/70 px-4 py-3.5 text-[14px] text-ink outline-none transition-all placeholder:text-muted-foreground/65 hover:bg-sand focus:border-bronze focus:bg-card focus:ring-4 focus:ring-bronze/10";
const labelClass = "text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground";

export function ContactSection() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = schema.safeParse({
      name: form.get("name"),
      phone: form.get("phone"),
      email: form.get("email"),
      projectType: form.get("projectType"),
      message: form.get("message") ?? "",
    });

    if (!parsed.success) {
      const next: Errors = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof Errors;
        if (key && !next[key]) next[key] = issue.message;
      });
      setErrors(next);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("loading");
    const data = parsed.data;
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
    <section id="contact" className="px-4 pb-8 pt-6 sm:px-6 sm:pb-10">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-ink p-5 shadow-float sm:rounded-[40px] sm:p-8 lg:p-12">
        <div className="grain absolute inset-0" aria-hidden="true" />

        <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <Reveal className="px-1 py-4 sm:px-3 lg:py-8">
            <p className="eyebrow text-bronze-soft">Free estimate</p>
            <h2 className="mt-4 font-display text-[2.5rem] leading-[0.98] tracking-[-0.02em] text-primary-foreground sm:text-[3.6rem]">
              Let&rsquo;s give your space{" "}
              <span className="italic text-bronze-soft">the finish it deserves.</span>
            </h2>
            <p className="mt-5 max-w-md text-[14px] leading-7 text-primary-foreground/62">
              Tell us what you are planning. We will follow up to review the scope and schedule an
              on-site estimate.
            </p>

            <div className="mt-8 grid gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="group flex items-center gap-3 rounded-[20px] bg-primary-foreground/[0.07] p-4 ring-1 ring-primary-foreground/10 transition-all hover:-translate-y-1 hover:bg-primary-foreground/[0.11]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 text-bronze-soft">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-primary-foreground/42">
                    Call
                  </span>
                  <span className="mt-1 block text-[13px] font-semibold text-primary-foreground">
                    {BUSINESS.phoneDisplay}
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="group flex items-center gap-3 rounded-[20px] bg-primary-foreground/[0.07] p-4 ring-1 ring-primary-foreground/10 transition-all hover:-translate-y-1 hover:bg-primary-foreground/[0.11]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 text-bronze-soft">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-primary-foreground/42">
                    Email
                  </span>
                  <span className="mt-1 block truncate text-[12px] font-semibold text-primary-foreground">
                    {BUSINESS.email}
                  </span>
                </span>
              </a>
            </div>

            <div className="mt-6 grid gap-2.5 text-[12px] text-primary-foreground/48">
              <div className="flex items-center gap-3">
                <Clock3 className="h-4 w-4 shrink-0 text-bronze-soft" aria-hidden="true" />
                {BUSINESS.hours}
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-bronze-soft" aria-hidden="true" />
                Serving {BUSINESS.area}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-[28px] bg-card p-6 shadow-float sm:p-9">
              {status === "success" ? (
                <div className="py-12 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-bronze">
                    <MessageCircle className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-6 font-display text-3xl text-ink">Your email draft is ready.</p>
                  <p className="mx-auto mt-4 max-w-sm text-[14px] leading-6 text-muted-foreground">
                    Send the draft from your email app, or call us directly at{" "}
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-semibold text-bronze underline-offset-4 hover:underline"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 rounded-full bg-sand px-6 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-ink transition-all hover:-translate-y-1 hover:bg-secondary"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-bronze">
                        Start your project
                      </p>
                      <p className="mt-2 font-display text-2xl text-ink sm:text-3xl">
                        Request a free estimate
                      </p>
                    </div>
                    <ArrowRight className="mb-1 h-5 w-5 text-bronze" aria-hidden="true" />
                  </div>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <Field label="Name" error={errors.name}>
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        className={fieldClass}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                      />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className={fieldClass}
                        placeholder="(555) 555-5555"
                        aria-invalid={Boolean(errors.phone)}
                      />
                    </Field>
                  </div>

                  <div className="mt-5">
                    <Field label="Email" error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        className={fieldClass}
                        placeholder="you@email.com"
                        aria-invalid={Boolean(errors.email)}
                      />
                    </Field>
                  </div>

                  <div className="mt-5">
                    <Field label="Project type" error={errors.projectType}>
                      <select
                        id="projectType"
                        name="projectType"
                        defaultValue=""
                        className={fieldClass}
                        aria-invalid={Boolean(errors.projectType)}
                      >
                        <option value="" disabled>
                          Select a project type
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
                      Project details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className={`${fieldClass} resize-none`}
                      placeholder="Tell us about the space, surfaces, and finish you want."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group mt-7 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-ink px-6 text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-1 hover:bg-bronze hover:shadow-lift disabled:translate-y-0 disabled:opacity-60"
                  >
                    {status === "loading" ? "Preparing your request…" : "Get a free estimate"}
                    {status !== "loading" && (
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                  <p className="mt-4 text-center text-[11px] text-muted-foreground">
                    Prefer text?{" "}
                    <a
                      href={BUSINESS.smsHref}
                      className="font-semibold text-bronze underline-offset-4 hover:underline"
                    >
                      Message {BUSINESS.phoneDisplay}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error: string | undefined;
  children: ReactNode;
}) {
  const id = label === "Project type" ? "projectType" : label.toLowerCase();
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      {children}
      {error && <p className="mt-2 text-[11px] font-semibold text-destructive">{error}</p>}
    </div>
  );
}
