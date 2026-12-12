# Felsökaren – hitta felet i systemet

Ett system i taget: mobilnätet, elnätet, vattnet, järnvägen och internet. Varje uppgift visar systemets delar som en karta och eleven trycker på den del som felet sitter i. Fel kostar ingenting – ledtråd efter ett fel, rätt del pulserar efter två, och förklaringen skrivs och läses upp.

![Felsökaren – hitta felet i systemet](public/kort.png)

**Spela:** https://felsokaren.skolappar.org · **På Skolappar:** [skolappar.org/app/felsokaren](https://www.skolappar.org/app/felsokaren) · öppen källkod (MIT)

## Om appen

Felsökaren är ett felsökningsspel om tekniska system för teknik i åk 7–9. Ett system i taget ritas upp som en karta med sina delar – mobil, mast, kärnnät och en annan mobil; kraftverk, transformator, ledning och lampa; vattentorn, pump, ledning och kran – och eleven trycker på den del där felet sitter.

Femton uppgifter i tre nivåer. Delarna: vad varje del gör i systemet (vad masten gör, vad transformatorn gör, vad pumpen gör). Var är felet? En beskrivning av ett symtom och eleven pekar ut den del som kan orsaka det. Vad hänger ihop? Felet sitter i en del och eleven avgör vilka andra delar som påverkas.

Systemen är mobilnätet, elnätet, vattnet i huset, järnvägen och internet. Förklaringen efter varje svar skrivs alltid som text och läses upp, så att eleven hör varför just den delen är boven. Stjärnor delas ut för uppgifter utan felgissning; ingen klocka, inget som tar slut och ingen förlust. En vuxenruta på startsidan anger vad appen tränar, Lgr22-punkten med ordagrant citat och källorna (Trafikverket, Energimyndigheten, Svenskt Vatten, Internetstiftelsen).

## Läroplanen

Felsökaren följer Lgr22 och tränar det här centrala innehållet:

- **Teknik, åk 7–9 – Tekniska lösningar:** Hur komponenter och delsystem benämns och samverkar inom tekniska system, till exempel informations- och kommunikationsteknik och transportsystem. (TK.7-9.2.1)

## Om Skolappar

Felsökaren är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Felsökaren körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
