import React, { useState } from 'react';
import { Button } from './components/Button/Button';
import { InputField } from './components/InputField/InputField';
import { ProductCard } from './components/ProductCard/ProductCard';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-shell" data-theme={theme}>
      <header className="app-header">
        <h1>Design System Preview</h1>
        <Button
          label={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          variant="secondary"
          onClick={toggleTheme}
        />
      </header>

      <section className="app-section">
        <h2>Buttons</h2>
        <div className="app-row">
          <Button label="Primary" variant="primary" />
          <Button label="Secondary" variant="secondary" />
          <Button label="Outline" variant="outline" />
          <Button label="Danger" variant="danger" />
          <Button label="Disabled" variant="primary" disabled />
        </div>
      </section>

      <section className="app-section">
        <h2>Input Fields</h2>
        <div className="app-row">
          <InputField
            label="Email"
            placeholder="you@example.com"
            helperText="Enter your work email."
          />
          <InputField
            label="Username"
            defaultValue="alex_dev"
            state="success"
            helperText="Available!"
          />
          <InputField
            label="Password"
            type="password"
            state="error"
            errorMessage="Password is too short."
          />
        </div>
      </section>

      <section className="app-section">
        <h2>Product Cards</h2>
        <div className="app-row">
          <ProductCard
            title="Wireless Headphones"
            category="Audio"
            price={79.99}
            rating={4.8}
            imageUrl="/images/headphones.svg"
          />
          <ProductCard
            title="Smart Watch Pro"
            category="Wearables"
            price={199.99}
            rating={4.9}
            badge="Featured"
            featured
            imageUrl="/images/watch.svg"
          />
          <ProductCard
            title="Mechanical Keyboard"
            category="Accessories"
            price={89.99}
            originalPrice={129.99}
            rating={4.7}
            badge="30% OFF"
            imageUrl="/images/keyboard.svg"
          />
        </div>
      </section>
    </div>
  );
}
