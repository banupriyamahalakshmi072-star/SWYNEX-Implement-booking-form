# SWYNEX Task 2 — Implement Booking Form

## Project overview
A responsive, client-side service booking form built with HTML, CSS and JavaScript. It validates the five task fields and displays clear, field-specific error messages. A successful submission displays a summary only; it does **not** create a real booking or send data to a server.

## Task requirements covered
- Booking form for `service_id`, `name`, `duration_min`, `price`, and `available_slot`.
- Actionable validation messages for missing and invalid values.
- Three automated validation cases (valid, missing inputs, and constraint violation), with expected and observed results in `validation-results.txt`.
- Documentation of inputs, assumptions, setup, workflow and limitations.

## Files
- `index.html` — form structure.
- `styles.css` — responsive layout and validation styling.
- `script.js` — form interaction and accessible error display.
- `validation.js` — reusable validation rules.
- `tests/validation.test.js` — automated tests using Node.js built-in test runner.
- `practice-data.csv` — **synthetic practice data**, created because the supplied `practice-data.csv` was not present in the materials received.
- `data-dictionary.csv` — field definitions and units for the synthetic data.
- `validation-template.csv` — validation test record template.
- `validation-results.txt` — observed automated test output.
- `workflow.md` — original-to-output workflow and assumptions.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser. No installation or internet connection is required.
3. Select a service, enter the requested details and press **Confirm booking**.
4. Try leaving fields empty or entering invalid values to see the actionable errors.

## Run automated validation tests
Install Node.js (version 18 or later), open a terminal in this project folder and run:

```bash
node --test tests/validation.test.js
```

## Validation rules and assumptions
- `service_id`: must match one of the five service IDs listed in the form.
- `name`: required; 2–60 characters; letters, spaces, apostrophes, periods and hyphens only.
- `duration_min`: required integer from 15 to 240, in 15-minute steps.
- `price`: required numeric amount from ₹0 to ₹50,000, up to two decimal places.
- `available_slot`: must match one of the four displayed sample slots.
- All sample records are fictional and labelled synthetic.
- The guide mentions supplied `practice-data.csv`, `data-dictionary.csv`, and `validation-template.csv`. Those source CSVs were not included with the uploaded PDFs. The included practice data is therefore a clearly labelled synthetic substitute, not the original source data.

## Limitations
- Client-side demonstration only; no backend, database, payment, email, authentication or real availability check.
- The displayed slots and service list are fixed sample values.
- A production booking system would need server-side validation and real-time slot checking.
