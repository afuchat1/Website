'use client';

import { useEffect } from 'react';

const SUPABASE_PROJECT_REF = 'rhnsjqqtdzlkvqazfcbg';
const AUTH_COOKIE_BASE = `sb-${SUPABASE_PROJECT_REF}-auth-token`;
const AUTH_COOKIE_PATTERN = new RegExp(
  `^${AUTH_COOKIE_BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\.\\d+)?$`,
);
const CODE_VERIFIER_COOKIE = `${AUTH_COOKIE_BASE}-code-verifier`;

function expireCookie(name: string, includeDomain: boolean) {
  const domain = includeDomain ? '; Domain=.afuchat.com' : '';
  document.cookie = `${name}=; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax; Secure${domain}`;
}

export default function ClearSharedAuthCookies() {
  useEffect(() => {
    const hostname = window.location.hostname;
    if (hostname !== 'afuchat.com' && !hostname.endsWith('.afuchat.com')) return;

    const visibleNames = document.cookie
      .split(';')
      .map((cookie) => cookie.trim().split('=', 1)[0])
      .filter(Boolean);

    const cookieNames = new Set([
      ...visibleNames.filter(
        (name) => AUTH_COOKIE_PATTERN.test(name) || name === CODE_VERIFIER_COOKIE,
      ),
      AUTH_COOKIE_BASE,
      CODE_VERIFIER_COOKIE,
    ]);

    for (const name of cookieNames) {
      // Remove both the shared root-domain cookie and any host-only copy.
      expireCookie(name, true);
      expireCookie(name, false);
    }
  }, []);

  return null;
}
