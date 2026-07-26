import { useMemo, useState } from 'react';

const SERVICE_TYPE_OPTIONS = [
  { value: 'routine-maintenance', label: 'Routine Maintenance' },
  { value: 'repair', label: 'Repair' },
  { value: 'major-overhaul', label: 'Major Overhaul' },
];

const INITIAL_VALUES = {
  serviceDate: '',
  serviceType: '',
  mileage: '',
  totalCost: '',
};

function startOfTodayLocal() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

function parseLocalDate(dateString) {
  if (!dateString) return null;
  const [year, month, day] = dateString.split('-').map(Number);
  if (!year || !month || !day) return null;
  const date = new Date(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function validateServiceRecord(values) {
  const errors = {};

  if (!values.serviceDate) {
    errors.serviceDate = 'Service date is required.';
  } else {
    const selected = parseLocalDate(values.serviceDate);
    const today = startOfTodayLocal();
    if (!selected || selected > today) {
      errors.serviceDate = 'Service date cannot be in the future.';
    }
  }

  if (!values.serviceType) {
    errors.serviceType = 'Service type is required.';
  }

  if (values.mileage === '' || values.mileage === null || values.mileage === undefined) {
    errors.mileage = 'Mileage is required.';
  } else {
    const mileageNumber = Number(values.mileage);
    if (
      !Number.isFinite(mileageNumber) ||
      !Number.isInteger(mileageNumber) ||
      mileageNumber <= 0
    ) {
      errors.mileage = 'Mileage must be a positive whole number greater than 0.';
    }
  }

  if (values.totalCost === '' || values.totalCost === null || values.totalCost === undefined) {
    errors.totalCost = 'Total cost is required.';
  } else {
    const costNumber = Number(values.totalCost);
    if (!Number.isFinite(costNumber) || costNumber < 0) {
      errors.totalCost = 'Total cost must be 0 or greater.';
    }
  }

  return errors;
}

function mockSubmitServiceRecord(payload) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(payload), 1000);
  });
}

export default function ServiceRecordForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const errors = useMemo(() => validateServiceRecord(values), [values]);
  const isFormValid = useMemo(
    () => Object.keys(errors).length === 0,
    [errors],
  );

  const showError = (field) => (touched[field] || submitAttempted) && errors[field];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSubmitMessage('');
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitAttempted(true);
    setSubmitMessage('');

    const validationErrors = validateServiceRecord(values);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await mockSubmitServiceRecord(values);
      setSubmitMessage('Service record saved successfully.');
      setValues(INITIAL_VALUES);
      setTouched({});
      setSubmitAttempted(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="service-record-form" onSubmit={handleSubmit} noValidate>
      <h2>Service Record</h2>

      <div className="form-field">
        <label htmlFor="serviceDate">Service Date</label>
        <input
          id="serviceDate"
          name="serviceDate"
          type="date"
          value={values.serviceDate}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError('serviceDate') ? 'true' : 'false'}
          aria-describedby={showError('serviceDate') ? 'serviceDate-error' : undefined}
          required
        />
        {showError('serviceDate') && (
          <p id="serviceDate-error" className="field-error" role="alert">
            {errors.serviceDate}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="serviceType">Service Type</label>
        <select
          id="serviceType"
          name="serviceType"
          value={values.serviceType}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError('serviceType') ? 'true' : 'false'}
          aria-describedby={showError('serviceType') ? 'serviceType-error' : undefined}
          required
        >
          <option value="">Select a service type</option>
          {SERVICE_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {showError('serviceType') && (
          <p id="serviceType-error" className="field-error" role="alert">
            {errors.serviceType}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="mileage">Mileage</label>
        <input
          id="mileage"
          name="mileage"
          type="number"
          min="1"
          step="1"
          value={values.mileage}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError('mileage') ? 'true' : 'false'}
          aria-describedby={showError('mileage') ? 'mileage-error' : undefined}
          required
        />
        {showError('mileage') && (
          <p id="mileage-error" className="field-error" role="alert">
            {errors.mileage}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="totalCost">Total Cost</label>
        <input
          id="totalCost"
          name="totalCost"
          type="number"
          min="0"
          step="0.01"
          value={values.totalCost}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError('totalCost') ? 'true' : 'false'}
          aria-describedby={showError('totalCost') ? 'totalCost-error' : undefined}
          required
        />
        {showError('totalCost') && (
          <p id="totalCost-error" className="field-error" role="alert">
            {errors.totalCost}
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting || !isFormValid}>
        {isSubmitting ? 'Submitting…' : 'Save Service Record'}
      </button>

      {submitMessage && (
        <p className="submit-message" role="status">
          {submitMessage}
        </p>
      )}
    </form>
  );
}
