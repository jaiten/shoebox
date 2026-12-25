import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { MotionConfig } from 'motion/react';
import './index.css';
import { initAnalytics } from './analytics';
import { initBotId } from 'botid/client/core';

// Both forms submit through the same endpoint. Initialize once, before React.
initBotId({
  protect: [{ path: '/api/inquiry', method: 'POST', advancedOptions: { checkLevel: 'basic' } }],
});

initAnalytics();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
);
