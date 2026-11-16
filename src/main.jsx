import React from 'react';
import { createRoot } from 'react-dom/client';
import Application from './components/Application.jsx';
import './index.css';
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Application />
  </React.StrictMode>,
);
