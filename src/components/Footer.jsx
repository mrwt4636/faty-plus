import React from 'react';
import Logo from './Logo.jsx';
import SocialIcons from './SocialIcons.jsx';

export default function Footer() {
  return (
    <footer className="fp-foot" id="contact">
      <Logo />
      <nav>
        <a href="#top">الأسئلة الشائعة</a>
        <a href="#top">الشروط والأحكام</a>
        <a href="#top">سياسة الخصوصية</a>
      </nav>
      <span className="fp-copy">© جميع الحقوق محفوظة لفتي بلس 2026</span>
      <SocialIcons />
    </footer>
  );
}
