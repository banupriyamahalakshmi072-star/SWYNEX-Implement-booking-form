document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  const alertBox = document.getElementById("form-alert");
  const confirmation = document.getElementById("confirmation");
  const summary = document.getElementById("booking-summary");
  const fields = ["service_id", "name", "duration_min", "price", "available_slot"];

  function clearErrors() {
    fields.forEach((field) => {
      const input = document.getElementById(field);
      const error = document.getElementById(`${field}-error`);
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      error.textContent = "";
    });
    alertBox.hidden = true;
    alertBox.textContent = "";
  }

  function showErrors(errors) {
    const messages = [];
    fields.forEach((field) => {
      if (errors[field]) {
        const input = document.getElementById(field);
        const error = document.getElementById(`${field}-error`);
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", `${field}-error`);
        error.textContent = errors[field];
        messages.push(errors[field]);
      }
    });
    if (messages.length) {
      alertBox.textContent = `Please correct ${messages.length} field(s): ${messages.join(" ")}`;
      alertBox.hidden = false;
      const firstInvalid = fields.find((field) => errors[field]);
      document.getElementById(firstInvalid).focus();
    }
  }

  fields.forEach((field) => {
    document.getElementById(field).addEventListener("input", () => {
      const input = document.getElementById(field);
      if (input.getAttribute("aria-invalid") === "true") {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
        document.getElementById(`${field}-error`).textContent = "";
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();
    confirmation.hidden = true;

    const data = Object.fromEntries(new FormData(form).entries());
    const errors = BookingValidation.validateBooking(data);
    if (Object.keys(errors).length) {
      showErrors(errors);
      return;
    }

    const serviceLabel = document.querySelector(`#service_id option[value="${data.service_id}"]`).textContent;
    const slotLabel = document.querySelector(`#available_slot option[value="${data.available_slot}"]`).textContent;
    const rows = [
      ["Service", serviceLabel],
      ["Name", data.name.trim()],
      ["Duration", `${data.duration_min} minutes`],
      ["Price", `₹${Number(data.price).toFixed(2)}`],
      ["Available slot", slotLabel]
    ];
    summary.replaceChildren();
    rows.forEach(([label, value]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      summary.append(dt, dd);
    });
    confirmation.hidden = false;
    confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
