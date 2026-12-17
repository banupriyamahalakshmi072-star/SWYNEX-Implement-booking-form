/* Pure validation rules shared by the form and automated tests. */
(function (root) {
  function validateBooking(data) {
    const errors = {};
    const serviceIds = ["SVC001", "SVC002", "SVC003", "SVC004", "SVC005"];
    const slots = [
      "2026-12-20 10:00", "2026-12-20 14:00",
      "2026-12-21 11:00", "2026-12-21 15:00"
    ];

    const serviceId = String(data.service_id || "").trim();
    const name = String(data.name || "").trim();
    const durationRaw = String(data.duration_min ?? "").trim();
    const priceRaw = String(data.price ?? "").trim();
    const slot = String(data.available_slot || "").trim();

    if (!serviceId) errors.service_id = "Please select a service.";
    else if (!serviceIds.includes(serviceId)) errors.service_id = "Choose a service from the list.";

    if (!name) errors.name = "Please enter your name.";
    else if (name.length < 2) errors.name = "Name must contain at least 2 characters.";
    else if (name.length > 60) errors.name = "Name must be 60 characters or fewer.";
    else if (!/^[\p{L}\p{M} .'-]+$/u.test(name)) errors.name = "Use letters, spaces, apostrophes or hyphens only.";

    if (!durationRaw) errors.duration_min = "Please enter the duration in minutes.";
    else {
      const duration = Number(durationRaw);
      if (!Number.isInteger(duration) || duration < 15 || duration > 240 || duration % 15 !== 0)
        errors.duration_min = "Enter a whole number from 15 to 240 in 15-minute steps.";
    }

    if (!priceRaw) errors.price = "Please enter the price in INR.";
    else {
      const price = Number(priceRaw);
      if (!Number.isFinite(price) || price < 0 || price > 50000 || !/^\d+(\.\d{1,2})?$/.test(priceRaw))
        errors.price = "Enter a valid amount from ₹0 to ₹50,000 (up to 2 decimal places).";
    }

    if (!slot) errors.available_slot = "Please choose an available slot.";
    else if (!slots.includes(slot)) errors.available_slot = "Choose one of the listed available slots.";

    return errors;
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { validateBooking };
  root.BookingValidation = { validateBooking };
})(typeof globalThis !== "undefined" ? globalThis : this);
