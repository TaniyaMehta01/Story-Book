import React, { useState, useEffect } from 'react';
import './InputField.css';

export const InputField = ({
  label = 'Label',
  placeholder = 'Enter text...',
  type = 'text',
  defaultValue = '',
  helperText = '',
  errorMessage = '',
  state = 'default',
  disabled = false,
  required = false,
  onChange,
}) => {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleChange = (event) => {
    setValue(event.target.value);
    if (onChange) {
      onChange(event);
    }
  };

  const inputClass = [
    'ui-input',
    state === 'error' ? 'ui-input--error' : '',
    state === 'success' ? 'ui-input--success' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="ui-input-group">
      {label && (
        <label className="ui-input-label">
          {label}
          {required && <span className="ui-input-required">*</span>}
        </label>
      )}
      <input
        className={inputClass}
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        onChange={handleChange}
      />
      {state === 'error' && errorMessage && (
        <span className="ui-input-message ui-input-message--error">
          {errorMessage}
        </span>
      )}
      {state !== 'error' && helperText && (
        <span
          className={`ui-input-message ${
            state === 'success' ? 'ui-input-message--success' : ''
          }`}
        >
          {helperText}
        </span>
      )}
    </div>
  );
};
