import React from 'react';
import { createRoot } from 'react-dom/client';
import Application from './components/Application.jsx';
import makeSampleSchedule from './sampleSchedule.js';
import './index.css';

const root = document.getElementById('root');
const sampleSchedule = root.hasAttribute('data-sample-week') ? makeSampleSchedule(new Date()) : undefined;

createRoot(root).render(
  <React.StrictMode>
    <Application sampleSchedule={sampleSchedule} />
  </React.StrictMode>,
);
