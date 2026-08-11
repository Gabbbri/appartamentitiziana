import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.appartamentitiziana.it',
  output: 'static',
  build: {
    format: 'directory',
  },
});
