# Felsökaren – koncept och testplan

**Mål (en sak):** eleven ska kunna känna igen delarna i ett tekniskt system och resonera om var
felet sitter när systemet inte fungerar.

**Målgrupp:** åk 7–9, teknik. 15 uppgifter i tre nivåer, en 5-minuterssession per nivå.

**Kärnmekanik (touch först):** systemet ritas som en rad delar med pilar mellan. Eleven trycker
på den del frågan pekar ut – ingen dragning, inget tangentbord. Rätt del blir grön och en
förklaring läses upp; fel del skakar och ger en ledtråd, efter två fel pulserar rätt del.

**Nivåer:** 1) Delarna – vad gör delen? 2) Var är felet? – en ledtråd, eleven utesluter det som
fungerar. 3) Vad hänger ihop? – delarnas roll i kedjan (kärnnät, upptransformator, reningsverk,
terminal, fiberbox).

**Belöning barnet kan berätta om:** stjärnor för varje uppgift man klarar utan att gissa fel, och
till slut en rad om de fem systemen: mobilnätet, elnätet, vattnet, järnvägen och internet.

**Vad eleven lär:** att en mast inte är ett nät, att nätstationen sänker spänningen, att
servisledningen är husets egen ledning, att ställverket sätter signalerna, att fiberboxen gör om
ljus till elektriska signaler.

**Lgr22:** TK.7-9.2.1 ”Hur komponenter och delsystem benämns och samverkar inom tekniska system,
till exempel informations- och kommunikationsteknik och transportsystem.”

**Varför det funkar på iPad:** allt ryms på en skärm, delarna är 96 px höga knappar (84 px i
tvåspalt på telefon), ingen text som måste läsas för att veta vad man ska göra – frågan läses
upp, och svaret är en bild av systemet.

## Testplan (mätbara krav)

1. Spelbart med bara fingrar: hela sessionen med `Input.dispatchTouchEvent`, inga klick.
2. Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` vid 1024×768,
   768×1024, 390×844 och 1440×900, mätt efter att startskärmen stängts.
3. Svensk text i barnets nivå, å/ä/ö, ”du”.
4. Återkoppling + nytt försök: fel svar kostar ingenting, rätt svar förklaras och läses upp.
5. Ingen inloggning, ingen reklam, inga länkar ut, ingen talsyntes – bara mp3.
6. Korrekt fakta: varje förklaring stämmer med källan som anges i vuxenrutan.
7. Kottens hörn: tomt 80×80 px uppe till vänster på start-, spel- och slutsidan.
8. Kortbild: 1200×900, ett spelmoment, ingen pålagd text.

## Validering (egen granskning, ingen andra agent tillgänglig i cron-körningen)

(a) Spelar ett barn frivilligt 5 minuter? Ja – femton korta uppgifter, omedelbar grön markering och
en förklaring som en vuxen kan haka på; fel kostar ingenting. Risken är att nivå 1 är för lätt för
åk 9; nivå 2–3 bär svårigheten.
(b) Träffar det ett verkligt kunskapskrav? Ja – TK.7-9.2.1 är ordagrant komponenter och delsystem
i tekniska system, med IKT och transporter som exemplet i kursplanen.
(c) Teknisk risk: låg. Statisk app, inga beroenden, ikoner och systemkarta ritade i kod; enda
rörliga delen är mp3-uppspelningen, som har bevisad pipeline från Fabrikslinjen.

Go: bygg.
