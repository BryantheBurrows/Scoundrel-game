import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The game scripts are shared with the Node tests: under Node they export
// through `module.exports`, in the browser they attach to globalThis. Vite
// would see `module.exports` and wrap them as CommonJS, so the browser
// branch never ran. Rewrite the check so the browser build takes it.
function browserGlobals() {
  return {
    name: 'scoundrel-browser-globals',
    enforce: 'pre',
    transform(code, id) {
      if (!/\/src\/[^/]+\.js$/.test(id) || !code.includes("typeof module !== 'undefined'")) return null;
      return { code: code.replaceAll("typeof module !== 'undefined'", 'false'), map: null };
    },
  };
}

export default defineConfig({
  plugins: [browserGlobals(), react()],
  build: {
    // public/assets holds the card art, so keep Vite's hashed bundles apart.
    assetsDir: 'static',
  },
});
