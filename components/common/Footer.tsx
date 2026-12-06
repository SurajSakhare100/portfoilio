import React from 'react';

import Container from './Container';
import { footerConfig } from '@/config/Footer';

export default function Footer() {
  return (
    <Container className="border-t border-border/70 py-10">
      <div className="flex flex-col items-center justify-center">
        <p className="text-sm text-secondary text-center">
          {footerConfig.text} <b>{footerConfig.developer}</b> <br /> &copy;{' '}
          {new Date().getFullYear()}. {footerConfig.copyright}
        </p>
      </div>
    </Container>
  );
}
