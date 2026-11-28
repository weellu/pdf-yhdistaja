// Rakentaa yhden itsenäisen HTML-tiedoston: pdf-lib upotetaan sivun sisään,
// jotta tiedosto toimii ilman verkkoyhteyttä ja sen voi jakaa sellaisenaan.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const html = readFileSync('src/index.html', 'utf8');
const kirjasto = readFileSync('node_modules/pdf-lib/dist/pdf-lib.min.js', 'utf8')
  .replace(/<\/script/gi, '<\\/script');

const merkki = /<!-- PDF-LIB:[^>]*-->\s*<script src="[^"]*pdf-lib\.min\.js"><\/script>/;
if (!merkki.test(html)) throw new Error('pdf-lib-merkintää ei löytynyt tiedostosta src/index.html');

const tulos = html.replace(merkki, () => `<script>\n/*! pdf-lib 1.17.1 | MIT-lisenssi | https://pdf-lib.js.org */\n${kirjasto}\n</script>`);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/pdf-yhdistaja.html', tulos);
console.log(`dist/pdf-yhdistaja.html valmis (${(tulos.length / 1024).toFixed(0)} kt)`);
