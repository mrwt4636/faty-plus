import React from 'react';
import StoreBadges from './StoreBadges.jsx';
import { img } from '../utils/assets.js';

export default function Hero() {
  return (
    <section className="fp-hero">
      <div className="fp-hero-text">
        <h1>
          فتي بلس
          <br />
          صيانة منزلك
          <br />
          <span className="g">بكل سهولة</span>
        </h1>
        <p>اطلب الفني المناسب لأي مشكلة في بيتك، وقارن بين العروض واختار الأفضل.</p>
        <StoreBadges />
      </div>
      <div className="fp-hero-art">
        <img src={img('hero.jpg')} alt="فني صيانة يحمل هاتفًا عليه تطبيق فتي بلس" />
      </div>
    </section>
  );
}
