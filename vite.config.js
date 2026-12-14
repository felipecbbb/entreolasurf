import { resolve } from 'path';
import { readdirSync, statSync } from 'fs';

// Auto-discover all index.html files (excluding dist/)
function discoverPages(root) {
  const pages = { main: resolve(root, 'index.html') };
  for (const entry of readdirSync(root)) {
    if (entry === 'dist' || entry === 'node_modules' || entry.startsWith('.')) continue;
    const dir = resolve(root, entry);
    if (!statSync(dir).isDirectory()) continue;
    const html = resolve(dir, 'index.html');
    try {
      statSync(html);
      pages[entry] = html;
    } catch { /* no index.html */ }
  }
  return pages;
}

export default {
  root: '.',
  build: {
    // El panel se usa desde un iPad/móvil con iOS antiguo. Vite 7 compila por
    // defecto para Safari 16+: sin esto, sintaxis moderna (||=, ?., ??, campos
    // de clase…) rompe el módulo entero y el login no hace nada.
    target: ['es2019', 'safari13', 'ios13'],
    cssTarget: ['safari13', 'ios13'],
    rollupOptions: {
      input: discoverPages(resolve(import.meta.dirname)),
    },
  },
};
