import React from 'react';
import StoreBadges from './StoreBadges.jsx';
import { img } from '../utils/assets.js';

export default function AppBanner() {
  return (
    <section className="fp-app" id="app">
      <img className="fp-app-art" src={img('cta.jpg')} alt="" />
      <div className="fp-app-text">
        <h2>
          حمّل تطبيق <span className="g">فتي بلس</span> الآن
        </h2>
        <p>واستمتع بكل سريع وموثوق لكل خدمات منزلك.</p>
        <StoreBadges />
      </div>
    </section>
  );
}
