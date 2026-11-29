import React from 'react';
import Icon from './Icon.jsx';
import { services } from '../data.js';
import { img } from '../utils/assets.js';

export default function Services() {
  return (
    <section className="fp-services" id="services">
      <div className="fp-title">
        <i />
        <h3>خدماتنا</h3>
        <i />
      </div>
      <div className="fp-grid">
        {services.map((s) => (
          <a className="fp-card" href="#app" key={s.title}>
            <div className="fp-card-text">
              <Icon kind={s.icon} />
              <span>{s.title}</span>
            </div>
            <img className="fp-card-img" src={img(s.image)} alt="" />
          </a>
        ))}
      </div>
    </section>
  );
}
