import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ServiceRecordForm, { validateServiceRecord } from './ServiceRecordForm';

function validFormValues(overrides = {}) {
  return {
    serviceDate: '2026-07-23',
    serviceType: 'repair',
    mileage: '12000',
    totalCost: '150.50',
    ...overrides,
  };
}

function setInputValue(labelMatcher, value) {
  const input = screen.getByLabelText(labelMatcher);
  fireEvent.change(input, { target: { value } });
  fireEvent.blur(input);
  return input;
}

async function fillValidForm(overrides = {}) {
  const values = validFormValues(overrides);

  setInputValue(/service date/i, values.serviceDate);
  fireEvent.change(screen.getByLabelText(/service type/i), {
    target: { value: values.serviceType },
  });
  setInputValue(/^mileage$/i, values.mileage);
  setInputValue(/total cost/i, values.totalCost);
}

describe('validateServiceRecord', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-07-23T12:00:00'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('rejects a future service date', () => {
    const errors = validateServiceRecord(
      validFormValues({ serviceDate: '2026-07-24' }),
    );
    expect(errors.serviceDate).toMatch(/future/i);
  });

  it('rejects non-positive mileage', () => {
    expect(validateServiceRecord(validFormValues({ mileage: '-5' })).mileage).toBeTruthy();
    expect(validateServiceRecord(validFormValues({ mileage: '0' })).mileage).toBeTruthy();
  });
});

describe('ServiceRecordForm', () => {
  it('shows a future date error and keeps submit disabled', async () => {
    render(<ServiceRecordForm />);

    await fillValidForm({ serviceDate: '2026-07-24' });

    const submitButton = screen.getByRole('button', { name: /save service record/i });
    expect(submitButton).toBeDisabled();

    expect(screen.getByText(/cannot be in the future/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/service date/i)).toHaveAttribute('aria-invalid', 'true');
  });

  it('shows a mileage error for negative values and keeps submit disabled', async () => {
    render(<ServiceRecordForm />);

    await fillValidForm({ mileage: '-10' });

    const submitButton = screen.getByRole('button', { name: /save service record/i });
    expect(submitButton).toBeDisabled();

    expect(
      screen.getByText(/positive whole number greater than 0/i),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/^mileage$/i)).toHaveAttribute('aria-invalid', 'true');
  });

  it('submits when the form is valid after the mock delay', async () => {
    vi.useFakeTimers();
    render(<ServiceRecordForm />);

    await fillValidForm();

    const submitButton = screen.getByRole('button', { name: /save service record/i });
    expect(submitButton).toBeEnabled();

    fireEvent.click(submitButton);
    expect(screen.getByRole('button', { name: /submitting/i })).toBeInTheDocument();

    await act(async () => {
      await vi.runAllTimersAsync();
    });

    expect(screen.getByText(/saved successfully/i)).toBeInTheDocument();
    vi.useRealTimers();
  });
});
