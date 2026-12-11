import React from 'react';
import './ComponentExample.css';

const currency = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });
export const cad = (cents) => currency.format(cents / 100);

export function componentExample(Story, { parameters }) {
  return (
    <div className="component-example">
      <Story />
      {parameters.implementation && (
        <footer><a href={parameters.implementation} target="_blank" rel="noreferrer">View implementation on GitHub</a></footer>
      )}
    </div>
  );
}
