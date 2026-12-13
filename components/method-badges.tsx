'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const METHOD = /^(GET|POST)(?=\s|$)/;

/**
 * Turns a leading GET/POST in code blocks into a colored badge, and tags
 * inline `GET` / `POST` code chips so CSS can color them.
 * Runs after hydration, so it never conflicts with React's render.
 */
export function MethodBadges() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector('.prose');
    if (!root) return;

    root.querySelectorAll<HTMLElement>('pre .line').forEach((line) => {
      if (line.dataset.badged) return;
      const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      const first = walker.nextNode() as Text | null;
      if (!first) return;
      const m = METHOD.exec(first.data.trimStart());
      if (!m) return;
      const lead = first.data.length - first.data.trimStart().length;
      const badge = document.createElement('span');
      badge.className = 'method-badge';
      badge.dataset.method = m[1];
      badge.textContent = m[1];
      const rest = document.createTextNode(first.data.slice(lead + m[1].length));
      const parent = first.parentNode!;
      parent.insertBefore(document.createTextNode(first.data.slice(0, lead)), first);
      parent.insertBefore(badge, first);
      parent.insertBefore(rest, first);
      parent.removeChild(first);
      line.dataset.badged = '1';
    });

    root.querySelectorAll<HTMLElement>(':not(pre) > code').forEach((code) => {
      const t = code.textContent?.trim();
      if (t === 'GET' || t === 'POST') code.dataset.method = t;
    });
  }, [pathname]);

  return null;
}
