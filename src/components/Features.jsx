import React from 'react';
import Icon from './Icon.jsx';
import { features } from '../data.js';
import { img } from '../utils/assets.js';

export default function Features() {
  return (
    <section className="fp-band" id="features">
      <div className="fp-house">
        <img src={img('house.jpg')} alt="" />
      </div>
      <h2>
        مختلف خدمات
        <br />
        <span className="g">الصيانة المنزلية</span>
        <br />
        في مكان واحد
      </h2>
      <div className="fp-feats">
        {features.map((f) => (
          <div className="fp-feat" key={f.title} tabIndex={0}>
            <Icon kind={f.icon} />
            <span>{f.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
