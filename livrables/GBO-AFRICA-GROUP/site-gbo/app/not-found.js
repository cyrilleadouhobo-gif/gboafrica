import Link from 'next/link';
import { css } from '../lib/css.js';
import GlowBlobs from '../components/GlowBlobs.js';

export const metadata = {
  title: 'Page introuvable — GBÔ AFRICA GROUP',
  description: 'Cette page n’existe pas ou plus',
};

const LINKS = [
  { label: 'Accueil', href: '/' },
  { label: 'GBÔ Fitness', href: '/fitness' },
  { label: 'GBÔ Academy', href: '/poles/academy' },
  { label: 'GBÔ Events', href: '/poles/events' },
  { label: 'GBÔ Technology', href: '/poles/technology' },
  { label: 'Contact', href: '/contact' },
];

export default function NotFound() {
  return (
    <section
      style={css(
        'position:relative;overflow:hidden;padding:clamp(64px,14vw,140px) clamp(20px,5vw,64px);text-align:center'
      )}
    >
      <GlowBlobs />
      <div style={{ position: 'relative', maxWidth: 640, margin: '0 auto' }}>
        <div
          style={css(
            "font-family:'Broaven';font-weight:700;font-size:clamp(64px,14vw,120px);letter-spacing:-3px;line-height:1;color:var(--lime,#C6F202)"
          )}
        >
          404
        </div>
        <h1 style={css("font-family:'Broaven';font-weight:700;font-size:clamp(22px,3.5vw,32px);letter-spacing:-1px;margin-top:12px")}>
          Page introuvable
        </h1>
        <p style={css('font-size:15px;color:var(--muted,#8a8a8a);line-height:1.6;margin-top:16px')}>
          Cette page n&apos;existe pas ou a été déplacée. Vous retrouverez sûrement ce que vous cherchez ici
        </p>

        <div style={css('display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:32px')}>
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className="btn-cta"
              style={css(
                i === 0
                  ? 'padding:14px 24px;border-radius:12px;background:var(--lime,#C6F202);color:#000;font-weight:700;font-size:14.5px'
                  : 'padding:14px 24px;border-radius:12px;border:1px solid var(--border,rgba(255,255,255,.2));color:#fff;font-weight:700;font-size:14.5px'
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
