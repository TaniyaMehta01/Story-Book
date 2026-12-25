import { InputField } from './InputField';

export default {
  title: 'Components/InputField',
  component: InputField,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number'],
    },
    state: {
      control: 'radio',
      options: ['default', 'error', 'success'],
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
    onChange: { action: 'changed' },
  },
};

export const Default = {
  args: {
    label: 'Full Name',
    placeholder: 'John Doe',
    type: 'text',
    state: 'default',
    disabled: false,
    required: false,
  },
};

export const WithHelperText = {
  args: {
    label: 'Email Address',
    placeholder: 'you@example.com',
    type: 'email',
    helperText: 'We will never share your email with anyone.',
    state: 'default',
    required: true,
  },
};

export const ErrorState = {
  args: {
    label: 'Email Address',
    placeholder: 'you@example.com',
    defaultValue: 'invalid-email',
    type: 'email',
    state: 'error',
    errorMessage: 'Please enter a valid email address.',
    required: true,
  },
};

export const SuccessState = {
  args: {
    label: 'Username',
    defaultValue: 'dev_alex',
    type: 'text',
    state: 'success',
    helperText: 'Username is available.',
  },
};

export const PasswordInput = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    type: 'password',
    helperText: 'Must be at least 8 characters.',
    required: true,
  },
};

export const Disabled = {
  args: {
    label: 'Account ID',
    defaultValue: 'ACC-20481',
    disabled: true,
  },
};
