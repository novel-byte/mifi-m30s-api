'use client';

import { useState } from 'react';

const tabs = {
  curl: `curl -A "$UA" \\
  "$BASE/reqproc/proc_get?cmd=system_status\\
&isTest=false&uniquelogincredentials=$SESSION"`,
  TypeScript: `const mifi = new MifiClient();
await mifi.login("admin", process.env.MIFI_PASSWORD!);

const radio = await mifi.get("system_status");
console.log(radio.rsrp, radio.sinr, radio.lte_band);`,
} as const;

export function HeroTabs() {
  const [tab, setTab] = useState<keyof typeof tabs>('curl');
  return (
    <div className="mt-10 max-w-lg border border-fd-border bg-fd-card/70 backdrop-blur">
      <div className="flex border-b border-fd-border font-mono text-xs">
        {(Object.keys(tabs) as (keyof typeof tabs)[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`px-4 py-2 transition-colors ${
              tab === k
                ? 'bg-fd-accent text-fd-foreground'
                : 'text-fd-muted-foreground hover:text-fd-foreground'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-6 text-fd-foreground/90">{tabs[tab]}</pre>
    </div>
  );
}
