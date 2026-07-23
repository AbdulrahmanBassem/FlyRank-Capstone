import { useState } from 'react';
import './CarMaintenanceForm.css';

const SERVICE_TYPES = [
  'Oil change',
  'Tire rotation',
  'Brake service',
  'Battery replacement',
  'Inspection',
  'Other',
];

const emptyForm = {
  serviceDate: '',
  serviceType: '',
  mileage: '',
  totalCost: '',
};

export default function CarMaintenanceForm() {
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted({
      serviceDate: form.serviceDate,
      serviceType: form.serviceType,
      mileage: Number(form.mileage),
      totalCost: Number(form.totalCost),
    });
    setForm(emptyForm);
  }

  return (
    <section className="maintenance-card" aria-labelledby="maintenance-heading">
      <header className="maintenance-card__header">
        <svg
          className="maintenance-card__icon"
          viewBox="0 0 48 48"
          width="48"
          height="48"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
          <path
            d="M24 2v8M24 38v8M2 24h8M38 24h8M7.5 7.5l5.6 5.6M34.9 34.9l5.6 5.6M7.5 40.5l5.6-5.6M34.9 13.1l5.6-5.6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <div>
          <h1 id="maintenance-heading">Log car maintenance</h1>
          <p className="maintenance-card__subtitle">
            Record service date, type, mileage, and cost for your records.
          </p>
        </div>
      </header>

      <form className="maintenance-form" onSubmit={handleSubmit} noValidate>
        <div className="maintenance-form__field">
          <label htmlFor="serviceDate">Service date</label>
          <input
            id="serviceDate"
            name="serviceDate"
            type="date"
            value={form.serviceDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="maintenance-form__field">
          <label htmlFor="serviceType">Type of service</label>
          <select
            id="serviceType"
            name="serviceType"
            value={form.serviceType}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="maintenance-form__field">
          <label htmlFor="mileage">Current mileage</label>
          <input
            id="mileage"
            name="mileage"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            placeholder="e.g. 45230"
            value={form.mileage}
            onChange={handleChange}
            required
          />
        </div>

        <div className="maintenance-form__field">
          <label htmlFor="totalCost">Total cost ($)</label>
          <input
            id="totalCost"
            name="totalCost"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            placeholder="0.00"
            value={form.totalCost}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="maintenance-form__submit">
          Save maintenance log
        </button>
      </form>

      {submitted && (
        <output className="maintenance-form__confirmation" aria-live="polite">
          Saved: {submitted.serviceType} on {submitted.serviceDate} at{' '}
          {submitted.mileage.toLocaleString()} mi — $
          {submitted.totalCost.toFixed(2)}
        </output>
      )}
    </section>
  );
}
