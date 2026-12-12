'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const GENDER_OPTIONS = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

const INITIAL_VALUES = {
  fullName: '',
  age: '',
  phoneNumber: '',
  gender: '',
};

export function validateParticipant(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }

  const ageNumber = Number(values.age);
  if (!values.age.trim()) {
    errors.age = 'Age is required.';
  } else if (
    !Number.isInteger(ageNumber) ||
    ageNumber < 1 ||
    ageNumber > 120
  ) {
    errors.age = 'Please enter a whole number between 1 and 120.';
  }

  const digitsOnly = values.phoneNumber.trim().replace(/[\s-]/g, '');
  if (!digitsOnly) {
    errors.phoneNumber = 'Phone number is required.';
  } else if (!/^(\+91)?[6-9]\d{9}$/.test(digitsOnly)) {
    errors.phoneNumber =
      'Please enter a valid 10-digit Indian mobile number (optional +91 prefix).';
  }

  return errors;
}

export default function ParticipantForm() {
  const router = useRouter();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateParticipant(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    sessionStorage.setItem(
      'participantDetails',
      JSON.stringify({
        fullName: values.fullName.trim(),
        age: Number(values.age),
        phoneNumber: values.phoneNumber.trim(),
        gender: values.gender,
      })
    );
    router.push('/questions');
  }

  return (
    <form className="participant-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label className="field-label" htmlFor="fullName">
          Full Name
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          className={`text-input${errors.fullName ? ' text-input--error' : ''}`}
          value={values.fullName}
          onChange={handleChange}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
        />
        {errors.fullName && (
          <p className="field-error" id="fullName-error">
            {errors.fullName}
          </p>
        )}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="age">
          Age
        </label>
        <input
          id="age"
          name="age"
          type="number"
          className={`text-input${errors.age ? ' text-input--error' : ''}`}
          value={values.age}
          onChange={handleChange}
          aria-invalid={Boolean(errors.age)}
          aria-describedby={errors.age ? 'age-error' : undefined}
        />
        {errors.age && (
          <p className="field-error" id="age-error">
            {errors.age}
          </p>
        )}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="phoneNumber">
          Phone Number
        </label>
        <input
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          placeholder="10-digit mobile number"
          className={`text-input${errors.phoneNumber ? ' text-input--error' : ''}`}
          value={values.phoneNumber}
          onChange={handleChange}
          aria-invalid={Boolean(errors.phoneNumber)}
          aria-describedby={
            errors.phoneNumber ? 'phoneNumber-error' : undefined
          }
        />
        {errors.phoneNumber && (
          <p className="field-error" id="phoneNumber-error">
            {errors.phoneNumber}
          </p>
        )}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="gender">
          Gender <span className="optional">(optional)</span>
        </label>
        <select
          id="gender"
          name="gender"
          className="select-input"
          value={values.gender}
          onChange={handleChange}
        >
          <option value="">Select an option</option>
          {GENDER_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="btn-row">
        <button type="submit" className="btn">
          Continue
        </button>
      </div>
    </form>
  );
}
