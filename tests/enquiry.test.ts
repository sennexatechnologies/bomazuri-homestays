import assert from "node:assert/strict";
import { test } from "node:test";
import {
  emptyEnquiry,
  enquiryMessage,
  nextDay,
  talaToday,
  validateEnquiry,
  whatsappHref,
} from "../src/enquiry.ts";
import type { Stay } from "../src/site-content.ts";

const retreat: Stay = {
  id: "retreat",
  name: "The One-Bedroom Retreat",
  shortName: "One-Bedroom Retreat",
  bedrooms: 1,
  capacity: 2,
  beds: "Queen bed",
  description: "",
  amenities: [],
  photos: [],
};

const today = "2028-02-28";
const details = {
  ...emptyEnquiry,
  name: "Sample Guest",
  phone: "+1 (202) 555-0100",
  stay: retreat.id,
  checkIn: today,
  checkOut: "2028-02-29",
  guests: "2",
};

test("accepts a leap-day checkout and optional fields left blank", () => {
  assert.deepEqual(validateEnquiry(details, retreat, today), {});
  assert.equal(nextDay(today), "2028-02-29");
  assert.equal(talaToday(new Date("2028-02-27T22:00:00Z")), today);
});

test("rejects missing fields, inconsistent stays, and invalid contact details", () => {
  const errors = validateEnquiry(emptyEnquiry, undefined, today);
  assert.deepEqual(Object.keys(errors), ["name", "phone", "stay", "checkIn", "checkOut", "guests"]);
  const invalid = validateEnquiry(
    { ...details, email: "not-an-email", phone: "abc123", stay: "home" },
    retreat,
    today,
  );
  assert.ok(invalid.email && invalid.phone && invalid.stay);
});

test("rejects impossible dates, dates in the past and non-increasing ranges", () => {
  assert.ok(validateEnquiry({ ...details, checkIn: "2028-02-30" }, retreat, today).checkIn);
  assert.ok(validateEnquiry({ ...details, checkIn: "2028-02-27" }, retreat, today).checkIn);
  assert.ok(validateEnquiry({ ...details, checkOut: today }, retreat, today).checkOut);
  assert.ok(validateEnquiry({ ...details, checkOut: "2028-02-27" }, retreat, today).checkOut);
});

test("enforces the selected stay capacity", () => {
  assert.ok(validateEnquiry({ ...details, guests: "3" }, retreat, today).guests);
  assert.ok(validateEnquiry({ ...details, guests: "1.5" }, retreat, today).guests);
  assert.ok(validateEnquiry({ ...details, guests: "0" }, retreat, today).guests);
  const home = { ...retreat, id: "home", capacity: 4 };
  assert.deepEqual(validateEnquiry({ ...details, stay: home.id, guests: "4" }, home, today), {});
  assert.ok(validateEnquiry({ ...details, stay: home.id, guests: "5" }, home, today).guests);
});

test("encodes the WhatsApp message and rejects unconfigured or unsafe destinations", () => {
  const message = enquiryMessage({ ...details, message: "A & B would like to visit." }, retreat);
  const href = whatsappHref("+1 (202) 555-0149", message);
  assert.ok(href);
  const url = new URL(href);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/12025550149");
  assert.equal(url.searchParams.get("text"), message);
  assert.match(
    message,
    /Accommodation: One-Bedroom Retreat\nCheck-in: 2028-02-28\nCheck-out: 2028-02-29\nGuests: 2/,
  );
  assert.doesNotMatch(message, /Email:/);
  assert.equal(whatsappHref("", message), undefined);
  assert.equal(whatsappHref("12025550149?text=injected", message), undefined);
});
