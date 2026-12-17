const test = require("node:test");
const assert = require("node:assert/strict");
const { validateBooking } = require("../validation.js");

const validBooking = {
  service_id: "SVC001",
  name: "Alex Kumar",
  duration_min: "30",
  price: "500.00",
  available_slot: "2026-12-20 10:00"
};

test("TC01: accepts a normal valid booking", () => {
  assert.deepEqual(validateBooking(validBooking), {});
});

test("TC02: reports required-field errors for an empty form", () => {
  const errors = validateBooking({});
  assert.deepEqual(Object.keys(errors).sort(),
    ["available_slot", "duration_min", "name", "price", "service_id"].sort());
  for (const message of Object.values(errors)) assert.ok(message.length > 0);
});

test("TC03: rejects duration outside 15-minute steps and negative price", () => {
  const errors = validateBooking({ ...validBooking, duration_min: "17", price: "-10" });
  assert.match(errors.duration_min, /15-minute steps/);
  assert.match(errors.price, /₹0 to ₹50,000/);
});

test("rejects a service ID not in the list", () => {
  const errors = validateBooking({ ...validBooking, service_id: "UNKNOWN" });
  assert.match(errors.service_id, /Choose a service/);
});

test("rejects a name containing unsupported characters", () => {
  const errors = validateBooking({ ...validBooking, name: "Alex123" });
  assert.match(errors.name, /Use letters/);
});
