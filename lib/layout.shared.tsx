import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="1.5" y="1.5" width="21" height="21" stroke="currentColor" strokeWidth="2" />
        <path d="M6 16v-3M10 16V9M14 16v-5M18 16V7" stroke="currentColor" strokeWidth="2" />
      </svg>
      MiFi API
    </span>
  );
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Logo />,
      url: '/docs',
    },
    links: [
      { text: 'Docs', url: '/docs', active: 'nested-url', on: 'nav' },
      { text: 'Authentication', url: '/docs/authentication', on: 'nav' },
      { text: 'Client guide', url: '/docs/client-guide', on: 'nav' },
    ],
  };
}
