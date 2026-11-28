import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "./Icon";
import {
  emptyEnquiry,
  enquiryMessage,
  formatStayDate,
  nextDay,
  talaToday,
  validateEnquiry,
  whatsappHref,
  type Enquiry,
  type Errors,
} from "./enquiry";
import type { SiteContent } from "./site-content";

function Field({
  name,
  label,
  error,
  wide,
  children,
}: {
  name: keyof Enquiry;
  label: ReactNode;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`field${wide ? " field--wide" : ""}`}>
      <label htmlFor={`enquiry-${name}`}>{label}</label>
      {children}
      {error && (
        <p id={`error-${name}`} className="form-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({
  site,
  property,
  openPrivacy,
}: {
  site: SiteContent;
  property: { id: string } | null;
  openPrivacy: () => void;
}) {
  const [values, setValues] = useState(emptyEnquiry);
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState<Enquiry | null>(null);
  const [status, setStatus] = useState("");
  const [focusSummary, setFocusSummary] = useState(false);
  const reviewTitle = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const stay = site.stays.find(({ id }) => id === values.stay);
  const selected = site.stays.find(({ id }) => id === summary?.stay);
  const today = talaToday();
  const earliestCheckOut = nextDay(values.checkIn >= today ? values.checkIn : today);
  const maxGuests = stay?.capacity ?? Math.max(1, ...site.stays.map(({ capacity }) => capacity));

  useEffect(() => {
    if (property) {
      setValues((previous) => ({ ...previous, stay: property.id, guests: "" }));
      setSummary(null);
      setErrors({});
      setStatus("");
    }
  }, [property]);

  useEffect(() => {
    if (focusSummary) {
      reviewTitle.current?.focus();
      setFocusSummary(false);
    }
  }, [focusSummary]);

  function fieldProps(name: keyof Enquiry) {
    return {
      id: `enquiry-${name}`,
      name,
      value: values[name],
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `error-${name}` : undefined,
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
      ) => {
        const value = event.target.value;
        setValues((previous) => ({
          ...previous,
          [name]: value,
          ...(name === "stay" ? { guests: "" } : {}),
        }));
        if (errors[name] || (name === "stay" && errors.guests)) {
          setErrors((previous) => ({
            ...previous,
            [name]: undefined,
            ...(name === "stay" ? { guests: undefined } : {}),
          }));
        }
      },
    };
  }

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, value.trim()]),
    ) as Enquiry;
    const issues = validateEnquiry(cleaned, stay);
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`#enquiry-${first}`)?.focus();
      return;
    }
    setSummary(cleaned);
    setStatus("");
    setFocusSummary(true);
  }

  if (summary && selected) {
    const message = enquiryMessage(summary, selected);
    const href = site.demo ? undefined : whatsappHref(site.whatsapp, message);

    return (
      <div className="enquiry-panel review-panel">
        <div className="eyebrow">
          <span /> Step 02 / Review
        </div>
        <h3 ref={reviewTitle} tabIndex={-1}>
          Review your enquiry
        </h3>
        <p>
          Your enquiry is ready to review. Nothing has been sent and no reservation has been made.
        </p>
        <dl className="enquiry-details">
          <div>
            <dt>Name</dt>
            <dd>{summary.name}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{summary.phone}</dd>
          </div>
          {summary.email && (
            <div>
              <dt>Email</dt>
              <dd>{summary.email}</dd>
            </div>
          )}
          <div>
            <dt>Accommodation</dt>
            <dd>{selected.shortName}</dd>
          </div>
          <div>
            <dt>Check-in</dt>
            <dd>{formatStayDate(summary.checkIn)}</dd>
          </div>
          <div>
            <dt>Check-out</dt>
            <dd>{formatStayDate(summary.checkOut)}</dd>
          </div>
          <div>
            <dt>Guests</dt>
            <dd>{summary.guests}</dd>
          </div>
          {summary.message && (
            <div className="field--wide">
              <dt>Message</dt>
              <dd className="whitespace-pre-wrap">{summary.message}</dd>
            </div>
          )}
        </dl>
        {!href && (
          <p className="demo-note">
            {site.demo
              ? "This private demo does not contact BomaZuri. You can copy the prepared message to try the workflow."
              : "The WhatsApp enquiry channel is not configured yet. You can copy the prepared message below."}
          </p>
        )}
        <div className="review-actions">
          {href ? (
            <a
              className="button button--primary"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                setStatus(
                  "Continue in WhatsApp and press Send to submit your enquiry. This is not a confirmed reservation.",
                )
              }
            >
              Continue to WhatsApp <Icon name="chat" />
            </a>
          ) : (
            <button
              className="button button--primary"
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  setStatus("Enquiry message copied. Nothing was sent.");
                } catch {
                  setStatus(
                    "Could not copy automatically. Open the message preview to copy it manually.",
                  );
                }
              }}
            >
              Copy enquiry message <Icon name="chat" />
            </button>
          )}
          <button
            className="text-link"
            type="button"
            onClick={() => {
              setSummary(null);
              setStatus("");
              requestAnimationFrame(() => form.current?.querySelector("input")?.focus());
            }}
          >
            Edit details
          </button>
        </div>
        <p className="action-status" role="status">
          {status}
        </p>
        <details className="message-preview">
          <summary>View prepared WhatsApp message</summary>
          <p>{message}</p>
        </details>
      </div>
    );
  }

  return (
    <form className="enquiry-panel" ref={form} noValidate onSubmit={review}>
      <div className="panel-heading">
        <div className="eyebrow">
          <span /> Step 01 / Your details
        </div>
        <h3>Plan your stay</h3>
        <p>All fields are required unless marked optional.</p>
      </div>
      {Object.values(errors).some(Boolean) && (
        <p className="form-alert" role="alert">
          Please check the highlighted details before continuing.
        </p>
      )}
      <div className="form-grid">
        <Field name="name" label="Full name" error={errors.name}>
          <input
            {...fieldProps("name")}
            autoComplete="name"
            maxLength={100}
            placeholder="Your full name"
            required
          />
        </Field>
        <Field name="phone" label="Phone number" error={errors.phone}>
          <input
            {...fieldProps("phone")}
            type="tel"
            autoComplete="tel"
            maxLength={30}
            placeholder="+254…"
            required
          />
        </Field>
        <Field
          name="email"
          label={
            <>
              Email address <small>(optional)</small>
            </>
          }
          error={errors.email}
        >
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@example.com"
          />
        </Field>
        <Field name="stay" label="Accommodation" error={errors.stay}>
          <select {...fieldProps("stay")} required>
            <option value="">Select a stay</option>
            {site.stays.map((option) => (
              <option key={option.id} value={option.id}>
                {option.shortName}
              </option>
            ))}
          </select>
        </Field>
        <Field name="checkIn" label="Check-in date" error={errors.checkIn}>
          <input {...fieldProps("checkIn")} type="date" min={today} required />
        </Field>
        <Field name="checkOut" label="Check-out date" error={errors.checkOut}>
          <input {...fieldProps("checkOut")} type="date" min={earliestCheckOut} required />
        </Field>
        <Field name="guests" label="Number of guests" error={errors.guests} wide>
          <select {...fieldProps("guests")} required>
            <option value="">Select number of guests</option>
            {Array.from({ length: maxGuests }, (_, index) => index + 1).map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </Field>
        <Field
          name="message"
          label={
            <>
              Additional message <small>(optional)</small>
            </>
          }
          error={errors.message}
          wide
        >
          <textarea
            {...fieldProps("message")}
            rows={3}
            maxLength={1000}
            placeholder="Anything you’d like us to know about your plans?"
          />
        </Field>
      </div>
      <button className="button button--primary enquiry-submit" type="submit">
        Review enquiry <Icon name="arrow" />
      </button>
      <p className="privacy-note">
        Your details stay in this tab until you choose to share them.{" "}
        <button className="inline-link" type="button" onClick={openPrivacy}>
          Privacy notice
        </button>
      </p>
    </form>
  );
}
