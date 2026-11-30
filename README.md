# Reflektion för U02

Lumi Hyväri <<lumi.hyvari@gmail.com>>

## Datans väg
> Följ ett anrop till GitHubs API från början till slut. Vad skickas, vad kommer tillbaka, och vad gör din kod med svaret innan något syns på skärmen?

### HTTP-kommunikationen: request till response

![GitHub API GET request](./001-gh-api-get.png)

1. Först skickar `./js/api.js` en `HTTP GET request` till API-endpoint:en `https://api.github.com/users/lumiwyou/repos`
2. Som svar skickar fjärrservern repo-datan för användaren `lumiwyou` i en `response`.

![Response-data](./002-response.png)

3. Denna `response` sparas i `reposResponse` och valideras med `!reposResponse.ok`, om det uppstod fel (annan statuskod än 200) så upplyses detta till förälder-funktionen med `throw`.

4. Sedan parserar vi JSON-datan från `response` med `.json()`-metoden.

### Enumererar repo-datan och skapar rader med kolumner/projektkort

![Kod](./003-iterering-och-rader.png) 

5. Sedan så enumererar vi datan repo-för-repo med `.forEach()`-metoden.

> Vårt mål är att skapa rader med högst `maxCol` projektkort.

6. För varje `repo` kontrollerar vi om den nuvarande raden `rowElement` är tom. Om den är tom så är det början av itereringen och i så fall skapar vi en ny rad.

7. Därefter kontrollerar vi om nuvarande projektkortet `col` har nått sitt högsta tillåtna antal i raden `maxCol` med en if-statement. Om så ska raden sparas till listan med repositories i HTML-strukturen `#reposList` med `.appendChild()`-metoden och sedan återställs variabeln `rowElement` med `.createElement()` som skapar ett nytt DOM-objekt.

### Nytt projektkort

![Kod](./004-nytt-projektkort.png) 

8. Sedan fortsätter koden med att skapa ett nytt projektkort `colElement` med `.createElement` och lägger sedan till all repo-information innuti `.innerHTML` i en HTML-struktur.

9. Sedan så läggs projektkortet till i raden `rowElement` och itereringen fortsätter.

## Två datakällor
> Ditt CV kommer från en JSON-fil du själv skrivit, dina projekt från GitHubs API. Vad skiljer källorna åt för din kod?

## DOM och händelser
> Hur bygger du om sidan när datan kommit in? Vilka händelser lyssnar du på, och varför just där?

## Markup du inte skrivit för hand
> Hur såg du till att det JavaScript genererar blev lika semantiskt och tillgängligt som det du skrev själv i u01?

## Temaväxlingen
> Hur löste du ljust och mörkt läge med CSS-variabler? Vad hade blivit svårare om du satt färgerna direkt i JavaScript?

## När det inte går som tänkt
> Vad händer i din kod om GitHub svarar långsamt, svarar med fel, eller svarar med en tom lista? Vad ser besökaren då?

## Styrkor och brister
> Vad blev bra, och vad skulle du bygga om med mer tid?
AI-verktyg. Om du använt dem: till vad, och vad ändrade du i det som genererades?