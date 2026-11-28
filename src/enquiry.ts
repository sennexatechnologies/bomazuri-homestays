import type { Stay } from "./site-content";

export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  stay: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
};

export type Errors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = {
  name: "",
  phone: "",
  email: "",
  stay: "",
  checkIn: "",
  checkOut: "",
  guests: "",
  message: "",
};

export function talaToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Africa/Nairobi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  return ["year", "month", "day"]
    .map((part) => parts.find((value) => value.type === part)?.value)
    .join("-");
}

function validDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const instant = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(instant.getTime()) && instant.toISOString().slice(0, 10) === date;
}

export function nextDay(date: string) {
  if (!validDate(date)) return undefined;
  const instant = new Date(`${date}T00:00:00Z`);
  instant.setUTCDate(instant.getUTCDate() + 1);
  const next = instant.toISOString().slice(0, 10);
  return validDate(next) ? next : undefined;
}

export function validateEnquiry(
  values: Enquiry,
  stay: Stay | undefined,
  today = talaToday(),
): Errors {
  const errors: Errors = {};
  const { name, phone, email, checkIn, checkOut, guests, message } = values;
  if (!name.trim() || name.length > 100 || /[\r\n]/.test(name))
    errors.name = "Enter your full name (up to 100 characters).";
  if (!/^\+?[\d ()-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, "")))
    errors.phone = "Enter a valid phone number, including the country code if needed.";
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))
    errors.email = "Enter a valid email address or leave this blank.";
  if (!stay || values.stay !== stay.id) errors.stay = "Choose an accommodation.";
  if (!validDate(checkIn)) errors.checkIn = "Enter a valid check-in date.";
  else if (checkIn < today) errors.checkIn = "Check-in cannot be in the past.";
  if (!validDate(checkOut)) errors.checkOut = "Enter a valid check-out date.";
  else if (validDate(checkIn) && checkOut <= checkIn)
    errors.checkOut = "Check-out must be after check-in.";
  if (!/^[1-9]\d*$/.test(guests)) errors.guests = "Choose the number of guests.";
  else if (stay && Number(guests) > stay.capacity)
    errors.guests = `This stay accommodates up to ${stay.capacity} guests.`;
  if (message.length > 1000) errors.message = "Keep your message to 1,000 characters or fewer.";
  return errors;
}

export function enquiryMessage(values: Enquiry, stay: Stay) {
  return [
    "Hello BomaZuri, I would like to enquire about accommodation.",
    "",
    `Name: ${values.name}`,
    `Accommodation: ${stay.shortName}`,
    `Check-in: ${values.checkIn}`,
    `Check-out: ${values.checkOut}`,
    `Guests: ${values.guests}`,
    `Phone: ${values.phone}`,
    ...(values.email ? [`Email: ${values.email}`] : []),
    ...(values.message ? ["", `Additional message: ${values.message}`] : []),
    "",
    "Kindly let me know the availability and applicable rates.",
    "",
    "Thank you.",
  ].join("\n");
}

export function whatsappHref(number: string, message?: string) {
  const digits = number.replace(/[\s()+-]/g, "");
  if (!/^[1-9]\d{6,14}$/.test(digits)) return undefined;
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export function formatStayDate(date: string) {
  return new Intl.DateTimeFormat("en-KE", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));
}
