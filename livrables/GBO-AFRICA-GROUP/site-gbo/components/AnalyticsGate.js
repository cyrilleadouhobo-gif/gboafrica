'use client';

import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/next';

const CONSENT_KEY = 'gbo_cookie_consent';
const CONSENT_EVENT = 'gbo-cookie-consent-changed';

// Vercel Web Analytics ne dépose pas de cookie (mesure agrégée, anonyme), mais on ne le
// charge qu'après un choix explicite "Accepter" dans CookieBanner — pas avant, et pas du
// tout en cas de "Refuser". CookieBanner émet CONSENT_EVENT au clic pour éviter d'avoir à
// recharger la page.
export default function AnalyticsGate() {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const check = () => {
      try {
        setAccepted(localStorage.getItem(CONSENT_KEY) === 'accepted');
      } catch {
        setAccepted(false);
      }
    };
    check();
    window.addEventListener(CONSENT_EVENT, check);
    return () => window.removeEventListener(CONSENT_EVENT, check);
  }, []);

  if (!accepted) return null;
  return <Analytics />;
}
