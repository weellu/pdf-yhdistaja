# PDF-yhdistäjä

Yhdistää useita PDF-tiedostoja yhdeksi tiedostoksi. Koko työkalu on yksi HTML-tiedosto, joka avataan
selaimessa (Edge, Chrome tai Firefox). Ei asennusta, ei ylläpitäjän oikeuksia eikä verkkoyhteyttä.
Tiedostot käsitellään vain omalla koneella.

## Käyttö (Windows)

1. Kopioi tiedosto `dist/pdf-yhdistaja.html` koneelle, esimerkiksi työpöydälle.
2. Kaksoisnapsauta sitä. Se aukeaa oletusselaimeen.
3. Valitse PDF-tiedostot tai raahaa ne ikkunaan. Lisää voi tuoda myöhemmin.
4. Järjestä tiedostot raahaamalla, nuolinapeilla tai napilla *Järjestä nimen mukaan*.
5. Kirjoita tiedostolle nimi ja paina *Yhdistä ja lataa*. Valmis tiedosto menee selaimen latauksiin.

## Rajoitukset

- Salasanalla suojattuja tai salattuja PDF-tiedostoja ei voi yhdistää. Ne merkitään listaan ja ohitetaan.
- Kirjanmerkit (sisällysluettelo PDF-lukijan sivupalkissa) eivät siirry yhdistettyyn tiedostoon.
- Hyvin suuret tiedostot (satoja megatavuja yhteensä) voivat olla hitaita, koska kaikki tehdään selaimen muistissa.

## Kehitys

Lähdekoodi on tiedostossa `src/index.html`. Valmis jaettava tiedosto rakennetaan komennolla:

```bash
npm install
npm run build
```

Komento upottaa [pdf-lib](https://pdf-lib.js.org)-kirjaston (MIT) sivun sisään ja kirjoittaa tuloksen
tiedostoon `dist/pdf-yhdistaja.html`.
