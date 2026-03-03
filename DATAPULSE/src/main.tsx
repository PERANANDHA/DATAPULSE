
import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import WrappedApp from './WrappedApp';
import { Toaster } from './components/ui/toaster';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WrappedApp />
    <Toaster />
  </React.StrictMode>
);
