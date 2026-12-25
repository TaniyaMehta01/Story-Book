import React from 'react';
import '../src/styles/theme.css';

const withTheme = (Story, context) => {
  const theme = context.globals.theme || 'light';

  return (
    <div
      data-theme={theme}
      style={{
        backgroundColor: 'var(--bg-page)',
        color: 'var(--text-primary)',
        padding: '24px',
        minHeight: '100vh',
        boxSizing: 'border-box',
        transition: 'background-color 0.2s ease, color 0.2s ease',
      }}
    >
      <Story />
    </div>
  );
};

const preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'sun', title: 'Light Mode' },
          { value: 'dark', icon: 'moon', title: 'Dark Mode' },
        ],
        showName: true,
        dynamicTitle: true,
      },
    },
  },
  decorators: [withTheme],
  parameters: {
    layout: 'fullscreen',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
