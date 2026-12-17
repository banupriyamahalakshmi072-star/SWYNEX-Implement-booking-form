# Original-to-output workflow

1. **Task source reviewed:** Task 2 brief and learning guide specify a booking form with validation for `service_id`, `name`, `duration_min`, `price`, and `available_slot`.
2. **Input availability checked:** The uploaded materials contained the brief, learning guide and submission checklist PDFs, but not the referenced CSV input files. No original CSV values were fabricated or represented as original.
3. **Working input created:** `practice-data.csv` contains 24 explicitly synthetic sample rows with the five required fields. `data-dictionary.csv` documents each field and units.
4. **Form implemented:** `index.html` collects all five fields. `styles.css` provides responsive presentation. `validation.js` applies documented constraints and returns field-specific errors. `script.js` displays errors and a success summary.
5. **Validation performed:** Node.js automated tests cover a normal valid case, missing inputs, and documented constraint violations. See `validation-results.txt`.
6. **Output saved:** The complete working project, test code, test results and documentation are included in this repository.

## Assumptions
- This is a fictional practice case.
- Service IDs and available slots are fixed sample options.
- Price is in Indian rupees (INR); duration is in minutes.
- Synthetic data is used because the original input CSVs were not supplied in the uploaded materials.

## Limitations
The form is a front-end demonstration only. It does not save bookings or verify real availability.
