/* mediom.app service worker. The file name is kept because every installed
   copy and every push subscription is registered under it.
   Everything lives in /sw-fallback.js (built from src/sw/sw.ts): kept page and
   files, API address finder, and since 2026-12-04 web push (notifications are
   shown by our own handler, the same on mediom.app and the mirrors; the
   Firebase SDK is no longer loaded here). Bump ?v= on every sw.ts change. */
importScripts('/sw-fallback.js?v=4');
