import { defineCloudflareConfig } from '@opennextjs/cloudflare';

// Workers Builds invokes npm run build before delegating deployment to OpenNext.
export default {
  ...defineCloudflareConfig(),
  buildCommand: 'next build',
};
