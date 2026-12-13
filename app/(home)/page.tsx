import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { HeroTabs } from '@/components/hero-tabs';

const sections = [
  { href: '/docs/authentication', title: 'Authentication', text: 'Nonce-salted login, session value, lockout and logout.' },
  { href: '/docs/status', title: 'Status and telemetry', text: 'Signal, SIM, battery, traffic and connected clients.' },
  { href: '/docs/wifi', title: 'Wi-Fi', text: 'SSID, security, MAC filter and client names.' },
  { href: '/docs/network', title: 'Network', text: 'APN, network selection, DHCP, roaming and cell lock.' },
  { href: '/docs/sms-ussd', title: 'SMS and USSD', text: 'Read and send messages, run USSD sessions.' },
  { href: '/docs/firewall', title: 'Firewall', text: 'URL filter, port filter, port map, UPnP and DMZ.' },
];

const snippet = `GET  /reqproc/proc_get?cmd=system_status
POST /reqproc/proc_post   goformId=REBOOT_DEVICE

{
  "rsrp": "-75",
  "sinr": "20.20",
  "lte_band": "3",
  "roam": "Home"
}`;

export default function HomePage() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="relative flex-1 overflow-hidden">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[520px]" aria-hidden />
        <section className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-24 md:grid-cols-2 md:items-start md:pt-32">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-fd-muted-foreground">
              Unofficial reference
            </p>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              <span className="text-gradient">Kimem MiFi M30S PRO</span>
              <br />
              <span className="text-fd-muted-foreground">web control API</span>
            </h1>
            <p className="mt-5 max-w-md text-fd-muted-foreground">
              Two routes, one session value. Read signal and status, manage Wi-Fi, SMS, APN and firewall rules from your own scripts and apps.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/docs"
                className="border border-fd-foreground bg-fd-foreground px-5 py-2.5 text-sm font-medium text-fd-background transition-opacity hover:opacity-90"
              >
                Read the docs
              </Link>
              <Link
                href="/docs/client-guide"
                className="border border-fd-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent"
              >
                TypeScript client
              </Link>
            </div>
            <HeroTabs />
          </div>

          <div className="border border-fd-border bg-fd-card shadow-[0_0_80px_-30px_color-mix(in_srgb,var(--color-fd-foreground)_25%,transparent)]">
            <div className="flex items-center gap-1.5 border-b border-fd-border px-4 py-2.5">
              <span className="size-2.5 border border-fd-border" />
              <span className="size-2.5 border border-fd-border" />
              <span className="size-2.5 border border-fd-border" />
              <span className="ml-2 font-mono text-xs text-fd-muted-foreground">192.168.0.1</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-fd-foreground/90">{snippet}</pre>
          </div>
        </section>

        <section className="relative mx-auto max-w-6xl px-6 pb-24">
          <div className="grid border-l border-t border-fd-border sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group border-b border-r border-fd-border bg-fd-background/60 p-6 transition-colors hover:bg-fd-accent"
              >
                <h3 className="text-sm font-medium">
                  {s.title} <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                </h3>
                <p className="mt-2 text-sm text-fd-muted-foreground">{s.text}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs text-fd-muted-foreground">
            Reverse-engineered from firmware 3.08.19. It can change without notice, and wrong writes can lock you out of the device.
          </p>
        </section>
      </main>
    </HomeLayout>
  );
}
