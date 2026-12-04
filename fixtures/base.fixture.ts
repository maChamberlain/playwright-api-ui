import { test as base } from '@playwright/test';

const AD_HOSTS = /googlesyndication|doubleclick|googleads|adservice|google-analytics|googletagmanager|fundingchoices/;

/** Blocks ads and consent popups, which otherwise cover elements and cause flaky clicks. */
export const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(
      (url) => AD_HOSTS.test(url.hostname),
      (route) => route.abort(),
    );
    await use(context);
  },
});
