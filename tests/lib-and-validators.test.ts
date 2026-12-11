import assert from "node:assert/strict";
import test from "node:test";

import { buildPasswordResetEmail } from "../src/lib/admin-reset-email.ts";

import {
  addDaysToIso,
  formatBookingDateLabel,
  formatSlotLabel,
  getUpcomingBookingDates,
  groupBookedSlotsByDate,
} from "../src/lib/booking-dates.ts";
import {
  buildTelHref,
  buildWhatsappHref,
  normalizeHttpsUrl,
} from "../src/lib/contact-links.ts";
import { extractFormStrings, resolveFieldError } from "../src/lib/form-data.ts";
import { signInSchema } from "../src/validators/admin.validator.ts";
import { bookingSchema } from "../src/validators/booking.validator.ts";
import { siteSettingsSchema } from "../src/validators/settings.validator.ts";
import { inquirySchema } from "../src/validators/studio.validator.ts";

test("contact link helpers normalize Bangladesh numbers and HTTPS URLs", () => {
  assert.equal(buildTelHref("01319101179"), "tel:+8801319101179");
  assert.equal(buildTelHref("+880 1319-101179"), "tel:+8801319101179");
  assert.equal(buildTelHref("   "), null);

  assert.equal(
    buildWhatsappHref("01319101179", "Hello ZentoNest"),
    "https://wa.me/8801319101179?text=Hello%20ZentoNest",
  );
  assert.equal(
    normalizeHttpsUrl("https://calendly.com/zentonest/20min"),
    "https://calendly.com/zentonest/20min",
  );
  assert.equal(normalizeHttpsUrl("javascript:alert(1)"), null);
});

test("form helpers extract strings and resolve first field error", () => {
  const formData = new FormData();
  formData.set("email", "admin@zentonest.com");
  formData.set("$ACTION_ID_123", "ignored");
  formData.set("file", new File(["hi"], "demo.txt"));

  assert.deepEqual(extractFormStrings(formData), {
    email: "admin@zentonest.com",
  });
  assert.equal(resolveFieldError(["Required", "Too short"]), "Required");
  assert.equal(resolveFieldError("Invalid"), "Invalid");
  assert.equal(resolveFieldError(undefined), undefined);
});

test("booking date helpers compute open studio days and group slots", () => {
  const dates = getUpcomingBookingDates("2026-12-10");
  assert.equal(dates.length, 14);
  assert.equal(dates[0]?.isoDate, "2026-12-11");
  assert.equal(dates[0]?.isOpen, false); // Friday closed
  assert.equal(dates[1]?.isOpen, false); // Saturday closed
  assert.equal(dates[2]?.isOpen, true); // Sunday open

  assert.equal(addDaysToIso("2026-12-10", 3), "2026-12-13");
  assert.equal(formatBookingDateLabel("2026-12-13"), "Sun, Dec 13");
  assert.equal(formatSlotLabel("14:00"), "2:00 PM");

  assert.deepEqual(
    groupBookedSlotsByDate([
      { meetingDate: "2026-12-13", meetingTime: "10:00" },
      { meetingDate: "2026-12-13", meetingTime: "14:00" },
    ]),
    { "2026-12-13": ["10:00", "14:00"] },
  );
});

test("Zod schemas reject invalid inputs and accept valid submissions", () => {
  const badLogin = signInSchema.safeParse({ email: "bad", password: "" });
  assert.equal(badLogin.success, false);

  const badInquiry = inquirySchema.safeParse({
    name: "",
    email: "not-an-email",
    subject: "",
    message: "short",
  });
  assert.equal(badInquiry.success, false);

  const validBooking = bookingSchema.safeParse({
    name: "Md Rakib Ali",
    email: "rakib@example.com",
    phone: "01319101179",
    meetingDate: "2026-12-13",
    meetingTime: "11:30",
    timezone: "Asia/Dhaka",
    topic: "Build MVP",
  });
  assert.equal(validBooking.success, true);

  const badSettings = siteSettingsSchema.safeParse({
    phoneDisplay: "01319101179",
    whatsappNumber: "+8801319101179",
    whatsappMessage: "Hi",
    calendlyUrl: "http://insecure.example.com",
    bookingNote: "Note",
    responseTime: "2h",
    studioEmail: "hello@zentonest.com",
    heroPrimaryCtaLabel: "Start",
    heroPrimaryCtaHref: "/contact",
    heroSecondaryCtaLabel: "Work",
    heroSecondaryCtaHref: "/case-studies",
    facebookUrl: "",
    linkedinUrl: "",
    instagramUrl: "",
    githubUrl: "",
  });
  assert.equal(badSettings.success, false);
});

test("buildPasswordResetEmail produces plain text and escaped HTML", () => {
  const email = buildPasswordResetEmail({
    resetUrl: "https://zentonest.com/reset-password#abcd&foo=<tag>",
    recipientEmail: "admin+test@zentonest.com",
    expiresMinutes: 30,
  });

  assert.equal(email.subject, "Reset your ZentoNest admin password");
  assert.match(email.text, /30 minutes/);
  assert.match(email.text, /https:\/\/zentonest\.com\/reset-password#abcd/);
  assert.match(email.html, /Reset password/);
  assert.match(email.html, /admin\+test@zentonest\.com/);
  assert.ok(!email.html.includes("<tag>"));
  assert.ok(email.html.includes("&lt;tag&gt;"));
});
