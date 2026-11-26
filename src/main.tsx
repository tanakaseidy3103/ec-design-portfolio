import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';
import './styles/portfolio.css';
import './styles/store.css';
import './styles/figma.css';
import { initFigmaCapture } from './figma/capture';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

initFigmaCapture();
