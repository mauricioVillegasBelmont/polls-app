// Entry point for the Polls App
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import App from './App';
import PollProvider from 'pollManager/context/Provider';

import './assets/index.css';

// Initialize the app
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <PollProvider configPath={'./config.json'}>
        <App />
      </PollProvider>
    </StrictMode>
  );
} else {
  console.error('Failed to find the root element');
}