import { defaultCache } from "@serwist/next/worker";
import type { PrecacheEntry, RuntimeCaching } from "serwist";
import { CacheFirst, ExpirationPlugin, RangeRequestsPlugin, Serwist } from "serwist";

declare const self: typeof globalThis & {
  __SW_MANIFEST: (PrecacheEntry | string)[];
};

const audioCache: RuntimeCaching = {
  matcher: ({ request, url }) => request.destination === "audio" || /\.(?:mp3|wav|ogg)$/i.test(url.pathname),
  handler: new CacheFirst({
    cacheName: "nyancy-button-audio",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 220,
        maxAgeSeconds: 30 * 24 * 60 * 60,
        maxAgeFrom: "last-used",
      }),
      new RangeRequestsPlugin(),
    ],
  }),
};

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  runtimeCaching: [audioCache, ...defaultCache],
});

serwist.addEventListeners();