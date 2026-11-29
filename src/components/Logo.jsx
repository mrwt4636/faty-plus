import React from 'react';
import { img } from '../utils/assets.js';

export default function Logo() {
  return (
    <span className="fp-logo">
      <img src={img('logo.jpg')} width="34" height="34" alt="" style={{ borderRadius: 9, display: 'block' }} />
      <b>فتي بلس</b>
    </span>
  );
}
