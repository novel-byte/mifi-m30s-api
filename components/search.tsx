'use client';

import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { staticClient, useStaticSearch } from 'fumadocs-core/search/client/orama-static';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const searchIndexUrl = `${basePath}/api/search`;

/**
 * Starts downloading the search index in the background. Fumadocs caches the
 * loaded index per URL, so the dialog reuses it and the first query is fast.
 */
export function preloadSearchIndex() {
  Promise.resolve(staticClient({ from: searchIndexUrl }).search('')).catch(() => {
    // The dialog retries and shows the error if the index is really missing.
  });
}

/** Searches the index exported at build time, so no server is needed. */
export default function StaticSearchDialog(props: SharedProps) {
  const search = useStaticSearch({ from: searchIndexUrl });

  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList />
      </SearchDialogContent>
    </SearchDialog>
  );
}
