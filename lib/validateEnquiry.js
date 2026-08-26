const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9][0-9\s-]{6,14}$/;
const COUNTRY_CODE_PATTERN = /^\+[0-9]{1,4}$/;
const HOTEL_CATEGORIES = ["Standard", "Deluxe", "Luxury"];

/**
 * Validates and normalizes an untrusted enquiry payload.
 * Returns { valid: true, data } or { valid: false, errors }.
 */
export function validateEnquiry(body) {
  const errors = {};
  const data = {};

  if (typeof body !== "object" || body === null) {
    return { valid: false, errors: { _root: "Request body must be a JSON object." } };
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  if (!fullName) errors.fullName = "Full name is required.";
  data.fullName = fullName;

  const countryCode = typeof body.countryCode === "string" ? body.countryCode.trim() : "";
  if (!countryCode || !COUNTRY_CODE_PATTERN.test(countryCode)) {
    errors.countryCode = "A valid country code is required.";
  }
  data.countryCode = countryCode;

  const contactNumber = typeof body.contactNumber === "string" ? body.contactNumber.trim() : "";
  if (!contactNumber || !PHONE_PATTERN.test(contactNumber)) {
    errors.contactNumber = "A valid contact number is required.";
  }
  data.contactNumber = contactNumber;

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = "A valid email address is required.";
  }
  data.email = email;

  const dateOfTravel = typeof body.dateOfTravel === "string" ? new Date(body.dateOfTravel) : null;
  const now = new Date();
  if (!dateOfTravel || Number.isNaN(dateOfTravel.getTime())) {
    errors.dateOfTravel = "A valid travel date is required.";
  } else if (dateOfTravel <= now) {
    errors.dateOfTravel = "Travel date must be in the future.";
  }
  data.dateOfTravel = dateOfTravel;

  const numberOfPeople = Number(body.numberOfPeople);
  if (!Number.isFinite(numberOfPeople) || numberOfPeople < 1) {
    errors.numberOfPeople = "Number of people must be at least 1.";
  }
  data.numberOfPeople = numberOfPeople;

  const numberOfChildren =
    body.numberOfChildren === undefined || body.numberOfChildren === ""
      ? 0
      : Number(body.numberOfChildren);
  if (!Number.isFinite(numberOfChildren) || numberOfChildren < 0) {
    errors.numberOfChildren = "Number of children cannot be negative.";
  }
  data.numberOfChildren = numberOfChildren;

  const hotelCategory = typeof body.hotelCategory === "string" ? body.hotelCategory.trim() : "";
  if (!HOTEL_CATEGORIES.includes(hotelCategory)) {
    errors.hotelCategory = `Hotel category must be one of: ${HOTEL_CATEGORIES.join(", ")}.`;
  }
  data.hotelCategory = hotelCategory;

  data.destinationInterest =
    typeof body.destinationInterest === "string" ? body.destinationInterest.trim() : "";

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, data };
}
