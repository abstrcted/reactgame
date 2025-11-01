import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Game from './app.tsx';
import './style.css';

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <Game />
  </StrictMode>
);
