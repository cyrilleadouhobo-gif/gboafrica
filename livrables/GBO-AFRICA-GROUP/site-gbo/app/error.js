'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { css } from '../lib/css.js';
import GlowBlobs from '../components/GlowBlobs.js';

export default function ErrorPage({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section
      style={css(
        'position:relative;overflow:hidden;padding:clamp(64px,14vw,140px) clamp(20px,5vw,64px);text-align:center'
      )}
    >
      <GlowBlobs />
      <div style={{ position: 'relative', maxWidth: 560, margin: '0 auto' }}>
        <h1 style={css("font-family:'Broaven';font-weight:700;font-size:clamp(24px,4vw,36px);letter-spacing:-1px")}>
          Une erreur est survenue
        </h1>
        <p style={css('font-size:15px;color:var(--muted,#8a8a8a);line-height:1.6;margin-top:16px')}>
          Quelque chose s&apos;est mal passé de notre côté. Réessayez, ou revenez à l&apos;accueil si le problème persiste
        </p>

        <div style={css('display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:32px')}>
          <button
            onClick={() => retry()}
            className="btn-cta"
            style={css('padding:14px 24px;border-radius:12px;background:var(--lime,#C6F202);color:#000;font-weight:700;font-size:14.5px;border:none;cursor:pointer')}
          >
            Réessayer
          </button>
          <Link
            href="/"
            className="btn-cta"
            style={css('padding:14px 24px;border-radius:12px;border:1px solid var(--border,rgba(255,255,255,.2));color:#fff;font-weight:700;font-size:14.5px')}
          >
            Accueil
          </Link>
        </div>
      </div>
    </section>
  );
}
