# Pawans Portfolio

## Reflektion
### Skiss till Kod
Jag började med att utgå från Pawans Figma-skiss och delade upp sidan i delar som återkommer: hero, resentation och erfarenhet, teknikstackar, projekt, kontakt och sidfot.  Dessa element lade jag in i [index.html](index.html) som `<section>`-element med egna ID:n. [css/index.css](./css/index.css) innehåller stilkoden för `index.css`. Jag använde bland annat centrerade innehållsytor (`div.section-content`,`div.section-column`), kort, bilder, och en gradient för att återskapa skissens hierarki. En utmaning var att få korten att fungera på mindre skärmar utan xy-overflowing. Därmed ändras layouten vid två brytpunkter.

### Semantik
Jag använder mig av semantiska html-taggar såsom `header`, `nav`, `main`, `section` och `footer` för sidans huvuddelar. `button` används för att öppna mobilmenyn. `div` används som wrappers för layout, kort och grupper som inte har egna semantiska betydelser. Däremot finns det förbättringar kvar:
- Kontaktdelen börjar med nya `h1` rubriker trots att sidan redan har en huvudrubrik. Detta orsakar problematik för sidläsare som behöver tolka en tydlig struktur.
- Projektlänkar saknar fungerande `href`-taggar.

### Layout
Jag använder mig av flexbox för layout av header, hero, och projektkortens innehåll där elementen behöver placeras och justeras längs en axis. Grid används för uppgifternas metadata i erfarenhetskorten då informationen passar redan i kolumner. CSS:en är mobile first där media queries anpassar till desktop. 

- Vid 800px ändras t.ex. projektens rader.
- Vid 600px staplas innehåll och mobilmeny-knappen visas.

### Tillgänglighet
Fälten `aria-expanded` och `aria-controls` användes för mobilmeny-knappen. [nav.js](./js/nav.js) uppdaterar menyernas öppna/stängda lägen så att de visas efter knapptryck. Sedan finns det förbättringar som saknas.

- Det saknas `aria-label` för länkar.
- Det saknas `alt` för bilder.
- Inget Lighthouse-test genomfördes för denna webbsida.

### The Ooga

The Ooga var en extradetalj som lades till.

### Styrkor och brister

I detta projekt användes en tydlig layout, flera responsiva regler och separata filer för javascript-kod och styling. En bättre git-commit historik hade varit önskat. Sedan behöver webbsidan testas i Lighthouse för tillgänglighetsmeriter, och flera webbläsare för att se om den fungerar korrekt.

### Länk till webbsidan
https://pawans-portfolio.rf.gd/?i=1