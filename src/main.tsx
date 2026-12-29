import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { setupGlobalHaptics } from './utils/haptics.ts';

// Initialize subtle haptics on interactive elements (.ios-button-primary, .ios-card-interactive)
setupGlobalHaptics();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
