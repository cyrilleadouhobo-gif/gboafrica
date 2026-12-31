import { NextResponse } from 'next/server';

// Edge-safe layer: security headers on every response, plus a cheap "is there even a
// session cookie" gate on /admin. The real, cryptographically-verified check against the
// database happens server-side in app/admin/(dashboard)/layout.js and in each
// /api/admin/* route handler (Prisma/SQLite needs the Node.js runtime, not Edge) — this
// middleware is a fast-fail convenience, never the sole security boundary.

const SESSION_COOKIE = 'gbo_session';
const CLIENT_SESSION_COOKIE = 'gbo_client_session';
const COACH_SESSION_COOKIE = 'gbo_coach_session';

export function proxy(request) {
  const nonce = crypto.randomUUID().replace(/-/g, '');
  const { pathname } = request.nextUrl;

  // Partagées admin + partenaire nutrition (même table AdminUser) — voir
  // app/admin/mot-de-passe-oublie/page.js.
  const isAdminPublicRoute =
    pathname === '/admin/login' || pathname === '/admin/mot-de-passe-oublie' || pathname === '/admin/reinitialiser-mot-de-passe';
  if (pathname.startsWith('/admin') && !isAdminPublicRoute && !request.cookies.get(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }
  // Exception : appelée par Vercel Cron (en-tête Authorization, jamais de cookie) — voir
  // app/api/admin/cron/purge-retention/route.js, qui fait lui-même le vrai contrôle
  // (CRON_SECRET ou session admin).
  const isCronRoute = pathname === '/api/admin/cron/purge-retention';
  if (pathname.startsWith('/api/admin') && !isCronRoute && !request.cookies.get(SESSION_COOKIE)) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }
  if (pathname.startsWith('/partenaires/nutrition') && pathname !== '/partenaires/nutrition/login' && !request.cookies.get(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL('/partenaires/nutrition/login', request.url));
  }
  if (pathname.startsWith('/api/partner/') && !request.cookies.get(SESSION_COOKIE)) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }
  const isClientAuthRoute =
    pathname === '/client/login' ||
    pathname === '/api/auth/client/login' ||
    pathname === '/client/mot-de-passe-oublie' ||
    pathname === '/client/reinitialiser-mot-de-passe';
  if (pathname.startsWith('/client') && !isClientAuthRoute && !request.cookies.get(CLIENT_SESSION_COOKIE)) {
    return NextResponse.redirect(new URL('/client/login', request.url));
  }
  if (pathname.startsWith('/api/client') && !request.cookies.get(CLIENT_SESSION_COOKIE)) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }
  const isCoachAuthRoute =
    pathname === '/coach/login' ||
    pathname === '/api/auth/coach/login' ||
    pathname === '/coach/mot-de-passe-oublie' ||
    pathname === '/coach/reinitialiser-mot-de-passe';
  if (pathname.startsWith('/coach') && !isCoachAuthRoute && !request.cookies.get(COACH_SESSION_COOKIE)) {
    return NextResponse.redirect(new URL('/coach/login', request.url));
  }
  if (pathname.startsWith('/api/coach') && !request.cookies.get(COACH_SESSION_COOKIE)) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  // Lu par app/layout.js pour masquer le header/footer publics sur le back-office et
  // l'espace partenaire nutrition — ces espaces ont leur propre chrome, voir plus bas.
  requestHeaders.set('x-pathname', pathname);

  const response = NextResponse.next({ request: { headers: requestHeaders } });

  const isDev = process.env.NODE_ENV !== 'production';

  // La CSP nonce + 'strict-dynamic' nécessite que Next.js propage automatiquement le même
  // nonce à TOUS ses propres scripts (framework, chunks Turbopack, scripts de hydration
  // internes). Constaté en prod le 31/12/2026 : cette propagation ne se fait pas sur ce
  // build Turbopack — aucun script Next.js ne recevait le nonce, donc le navigateur
  // bloquait tout le JS et le site entier restait figé (seul le hero, statique,
  // s'affichait). Repasse sur l'approche "sans nonce" documentée par Next.js
  // (node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md, section
  // "Without Nonces") : 'self' couvre les scripts same-origin, 'unsafe-inline' couvre les
  // scripts inline générés par Next (ignoré par les navigateurs seulement si un nonce est
  // aussi présent dans la directive, ce qui n'est plus le cas ici).
  const scriptSrc = isDev ? "script-src 'self' 'unsafe-eval' 'unsafe-inline'" : "script-src 'self' 'unsafe-inline'";

  const csp = [
    "default-src 'self'",
    scriptSrc,
    // Inline style attributes (style={{...}}) can't carry a nonce — CSP has no nonce
    // mechanism for style="" attributes, only for <style> elements. Allowing unsafe-inline
    // for styles only (not scripts) keeps the high-value XSS protection on script-src
    // while accepting the much lower risk profile of inline CSS.
    "style-src 'self' 'unsafe-inline'",
    // TODO: drop images.unsplash.com once real GBÔ photography replaces the temporary
    // stock images (see lib/stockPhoto.js) — no third-party image host should be needed then.
    "img-src 'self' data: https://images.unsplash.com https://images.pexels.com",
    // Broaven is self-hosted (public/fonts/broaven) — no external font host needed.
    "font-src 'self'",
    isDev ? "connect-src 'self' ws:" : "connect-src 'self'", // ws: for the dev-mode HMR websocket
    // Carte de localisation sur /contact, embarquée via iframe (pas d'API key nécessaire
    // pour ce format q=...&output=embed).
    "frame-src https://www.google.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    'upgrade-insecure-requests',
  ].join('; ');

  response.headers.set('Content-Security-Policy', csp);
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'geolocation=(), camera=(), microphone=(), payment=()');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
