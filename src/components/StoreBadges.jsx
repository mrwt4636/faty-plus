import React from 'react';
import { img } from '../utils/assets.js';
import { goTo } from '../utils/scroll.js';

// Google Play and App Store badges. Replace href="#app" with your real store links when ready.
export default function StoreBadges() {
  return (
    <div className="fp-badges">
      <a className="fp-badge" href="#app" onClick={goTo('app')}>
        <img src={img('gplay.png')} alt="احصل عليه من Google Play" />
      </a>
      <a className="fp-badge" href="#app" onClick={goTo('app')}>
        <img src={img('appstore.png')} alt="حمّل من App Store" />
      </a>
    </div>
  );
}
