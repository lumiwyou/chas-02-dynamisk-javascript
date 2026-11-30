# Reflektion för U02

Lumi Hyväri <<lumi.hyvari@gmail.com>>

Live-sida https://chas-u02-dynamisk-javascript.lumi-hyvari.workers.dev/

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

8. Sedan fortsätter koden med att skapa ett nytt projektkort `colElement` med `.createElement` och lägger sedan till all repo-information innuti `.innerHTML` i en HTML-struktur med *string-interpolation*.

9. Sedan så läggs projektkortet till i raden `rowElement` och itereringen fortsätter.

## Två datakällor
> Ditt CV kommer från en JSON-fil du själv skrivit, dina projekt från GitHubs API. Vad skiljer källorna åt för din kod?

Båda källorna inhämtas med `fetch()` men utförs av två olika funktioner: `loadCV()` och `loadRepositories()`. Båda källorna använder även samma sätt att visa informationen på skärmen med hjälp av en `.forEach`-loop av datan och `.createElement` innehållande `.innerHTML` med JSON-datan.

**Det största som skiljer dessa åt är faktum att den ena hämtas från en server-fil medan den andra från en REST API-endpoint.**

## DOM och händelser
> Hur bygger du om sidan när datan kommit in? Vilka händelser lyssnar du på, och varför just där?

![](./005-async-promise-all.png)

En asynchronous funktion `loadAll()` använder `Promise.all()` för att köra `loadCV()` och `loadRepositories()` där en `loadingScreen` visas istället för en tom-skärm medan datan laddas in i `reposList`. Där görs även toppnivå-felhantering där fel från underliggande funktioner skickas upp till denna nivån och visas i `loadingScreen` som ett felmeddelande. När de två API-funktionerna är klara så tas ´loadingScreen´ bort och datan visas på skärmen.

### Motivering
Denna metoden användes eftersom här kan vi centralt hantera fel från flera underliggande system och bestämma när datan ska visas efter att alla funktioner är klara.

## Markup du inte skrivit för hand
> Hur såg du till att det JavaScript genererar blev lika semantiskt och tillgängligt som det du skrev själv i u01?

Genom att använda samma elementattribut och HTML-struktur.

## Temaväxlingen
> Hur löste du ljust och mörkt läge med CSS-variabler? Vad hade blivit svårare om du satt färgerna direkt i JavaScript?

Jag skapade CSS-variabler för varje del av webbsidan (text, knapp, gradient, border, ..) och sedan en klass `html.theme-dark` som ersätter CSS-variablernas föregående värde med nya som passar temat om klassattributet `theme-dark` finns (styrs av javascript-logiken). Sedan skapade jag en HTML-knapp som lät användaren manuellt ändra färgtemat och JavaScript som hanterade logiken.

### JavaScript-logiken
![](./006-theme-logic.png)

En `eventListener` används på `#theme-toggle-btn`. När användaren klickar på knappen så kontrolleras det om `preferred-theme` finns i `sessionStorage`. Om inte så antas temat vara nuvarande ljust. Annars så tas detta reda på genom att kontrollera `html.classList` om det innehåller `theme-{dark|light}`.

Sedan återställs `html.classList` med `.remove()` och det nya temat (motsatsen av det nuvarande) läggs till. Därefter sparas det nya temat i `sessionStorage` så att det används nästa gång sidan renderas och texten i `theme-toggle-btn` byts om till `{Light mode|Dark mode}`.

## När det inte går som tänkt
> Vad händer i din kod om GitHub svarar långsamt, svarar med fel, eller svarar med en tom lista? Vad ser besökaren då?

Om Github-API:n svarar långsamt så syns en `loadingScreen`. Om det blir fel så visas ett felmeddelande i `loadingScreen`. Om det skulle finnas en tom lista så blir innehållet tomt.

## Styrkor och brister
> Vad blev bra, och vad skulle du bygga om med mer tid?

- Jag tycker att Ooga-logiken blev bra eftersom den använder sig av `requestAnimationFrame` och färg samt position som förändras kontinuerligt.

## AI-verktyg
> Om du använt dem: till vad, och vad ändrade du i det som genererades?

- Jag använde AI-verktyg för att göra om fixerade färgvärden i `./css/index.css` till CSS-variabler. Detta eftersom det finns ingen mening i att göra det manuellt. Jag granskade stilkoden och den fungerade som den skulle.

- Ett bugg uppstår i Ooga-koden om användaren klickar på `magic-btn` flera gånger. Detta eftersom nya instanser av `ooga()` skapas vilket fördubblar hur många gånger per tick som färg och position-värdena förändras vilket resulterar i en ökad hastighet av the Ooga! Denna bugg behåller jag eftersom den är rolig. Denna hade kunnat fixas med hjälp av en *mutex semaphore* som låser Ooga-funktionerna till en instans.
