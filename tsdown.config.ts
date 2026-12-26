import { defineConfig } from 'tsdown';

export default defineConfig([
  {
    entry: {
      index: 'src/index.ts',
      errors: 'src/errors.ts',
    },
    clean: true,
    format: 'esm',
    unbundle: true,
    minify: 'dce-only',
    fixedExtension: false,
    dts: true,
    platform: 'neutral',
    deps: {
      neverBundle: [/^node:/],
    },
    target: 'esnext',
    exports: true,
  },
  {
    entry: {
      index: 'src/index.ts',
    },
    clean: false,
    format: 'iife',
    globalName: 'ncRfc',
    unbundle: false,
    minify: true,
    fixedExtension: false,
    dts: false,
    platform: 'browser',
    deps: {
      alwaysBundle: ['luxon'],
      onlyBundle: ['luxon'],
    },
    target: 'baseline-widely-available',
  },
]);
