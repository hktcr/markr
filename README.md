# MärkR

Bokmärkesarkiv med sökning och stjärnkarta. Statisk sida på GitHub Pages,
inga produktionsberoenden och inget byggsteg. Testmiljön har ett låst
utvecklingsberoende på jsdom.

## Idén

Tom sökning visar åtta stabila verksamhetsområden samt ämnesingångarna
Fotografi och bildskapande och Ljud och fältinspelning. Ämnesingångarna
återanvänder filtren Fotografi och Ljud och samlar poster över områdesgränserna.
De visas endast när filtret har träffar. Linjerna visar ingångar som delar
ämnen, projekt eller kontexter. Klick öppnar motsvarande bokmärken.
Bandet "I träffarna" visar därefter relevanta
typer, kontexter, projekt och ämnen som klickbara facetter.

Startvyn bär tre element och inget mer: ordmärket, okularet, stjärnorna.
Antalet bokmärken står i sökrutans platshållare i stället för i en statusrad,
och datum plus eventuella anmärkningar sjunker ner till horisontraden längst
ner tillsammans med de två textlänkarna. Stjärnorna saknar sifferetiketter
eftersom prickens storlek redan bär den informationen, men antalet finns kvar
i `aria-label` för skärmläsare. Ingenting i vyn upprepar något annat.

## Filer

| Fil | Innehåll |
|---|---|
| `index.html` | Struktur: sökfält, himmel, resultat och fullskärmslager |
| `style.css` | Sot, papper och mässing. Alla färger som variabler i `:root` |
| `gor-ikoner.py` | Ritar ikonerna deterministiskt. Auktoritativ källa vid tvivel |
| `app.js` | Sökmotor, söktillstånd, träffdetaljer, Driveindex, fullskärm, Nodnätverk, canvas och tangentbord |
| `bokmarken.json` | Datan, Single Source of Truth |
| `stada.mjs` | Granskar datafilen, föreslår rättad version, rör aldrig originalet |
| `test.mjs` | Kör regressions-, corpus-, relations- och tillståndskontroller |
| `fixtures/` | Versionslåsta facit för pre-FotoR-sökning, FotoR- och Drivedelta samt relationer |
| `package.json`, `package-lock.json` | Reproducerbar jsdom-baserad testmiljö |

## Arkitektur för himlen

Stjärnfältet och kanterna ritas på en canvas som är rent dekorativ och
`aria-hidden`. Varje tagg är däremot ett riktigt `<button>`-element som
kraftsimuleringen flyttar med transform. Därför fungerar tab, skärmläsare
och 44-pixelsytor utan extra arbete, och grafen är användbar, inte bara vacker.

Simuleringen är egen, cirka nittio rader: parvis frånstötning, fjädrar längs
samförekomstkanterna, svag dragning mot mitten, en undantagszon runt sökfältet
som inget får skymma, och mjuka skärmkanter med plats för etiketterna. Den
somnar när den är färdigräknad. På enheter med mus och utan
`prefers-reduced-motion` ligger en svag drift kvar, annars står himlen still.

Alla verksamhetsområden och ämnesingångar visas i en fast ordning.
På skärmar under 1000 px används två fasta kolumner med radbrutna etiketter.
På låga landskapsskärmar används två rader om fem noder. Dessa kompakta
layouter har ingen fysikdrift. Samma ingångar finns som kortlista via
"Alla ingångar". Bokmärkenas verksamhetsområden och sökrankning ändras inte.

Stjärnorna tänds stegvis vid ankomst, 35 ms mellan varje, taket ligger på
600 ms. Hovring eller tangentbordsfokus på en stjärna dämpar allt utom dess
stjärnbild, både noder och linjer, så att klustret träder fram ur bruset.
All denna rörelse lyder `prefers-reduced-motion`.

## Dataformat

```json
{
  "uppdaterad": "2026-07-28",
  "bokmarken": [
    {
      "id": 219,
      "url": "https://exempel.se/sida",
      "titel": "Rubriken på sidan",
      "beskrivning": "En eller två rader om varför den är sparad.",
      "omrade": "Skola och undervisning",
      "typ": "Dokument",
      "kontexter": ["Björnekullaskolan"],
      "projekt": [],
      "amnen": ["Didaktik", "Bedömning"],
      "period": "HT26",
      "livscykel": "Aktiv",
      "favorit": false,
      "legacyTaggar": ["Skola", "Dokument"],
      "mappForalderId": null,
      "tillagd": "2026-07-28"
    }
  ]
}
```

`url` är identiteten och `id` ska vara stabilt. `omrade` är exakt ett
verksamhetsområde. Typ, kontexter, projekt, ämnen, period och livscykel är
separata facetter. `legacyTaggar` bevarar den tidigare taxonomin och ingår i
sökningen, men visas inte som huvudkategorier. För Drive-mappar kan det valfria
`mappForalderId` peka på en annan Drive-post och därmed beskriva en verifierad
mapphierarki. Referensen får inte bilda en cykel.

## Frisläppta NP-uppgifter

Sök per arbetsområde (t.ex. NP ellära, NP magnetism eller NP induktion). Registrera ett djuplänkat kort per verifierad uppgift och en gemensam samling. Varje kort ska länka direkt till uppgift och till rätt sida i officiell bedömningsanvisning. Se [NP-rutinen](https://github.com/hktcr/gaia-tools/blob/main/np-ellara/AGENTS.md).

## Sökningen

Varje sökord måste träffa någonstans, orden kombineras med OCH så att fler
ord smalnar av. Ord som börjar med `#` är kategorifilter. Delsträngsmatchning,
`didakt` hittar `didaktik`. `vik()` fäller diakriter så att `bedomning` hittar
`bedömning`, valet ligger bakom konstanten `FALL_DIAKRITER`.

Poäng per ord, högsta värdet räknas, summeras över orden:

| Träffen finns i | Poäng |
|---|---|
| Titeln börjar med ordet | 6 |
| Tagg exakt lika med ordet | 5 |
| Ordet finns i titeln | 4 |
| Tagg börjar med ordet | 3 |
| Beskrivningen | 2 |
| Url:en | 1 |

Konstanterna ligger överst i `app.js`. De är en bedömning, inte ett mätt resultat.

### Aktiva bokmärken och arkiv

Välj **Visa** under sökfältet: **Aktiva bokmärken** (standard),
**Alla, inklusive arkiv** eller **Endast arkiv**. Tom sökning i arkivläget
visar samtliga arkiverade poster; skriv sedan sökord eller välj facetter
för att begränsa träffarna. Samma omfång används i senaste poster,
områdesindex, Drivegenvägar, relaterade länkar och fullskärm. Escape från
sökfältet återgår till den aktiva stjärnkartan; i fullskärm stänger första
Escape lagret och bevarar sökningen.

Poster med `livscykel: "Arkiverad"` visas i dämpad grågul ton och har alltid
textmarkeringen **Arkiverad**, även i fullskärm och bland relaterade länkar.
Arkivering ändrar inte själva dokumentet eller adressen. En arkivpost kan
ha en äldre eller avpublicerad målsida; dess beskrivning och historik finns
kvar. Se [arkiveringsloggen](ARKIVERING_2026-10-15.md) för omfång och
återställning av de sju poster som arkiverades 2026-10-15.
I webbappöversikten finns de fyra äldre workshopversionerna under den
infällbara rubriken **Arkiverade presentationer**, stängd från början.

### Fullskärm och Nodnätverk

Den kompakta träfflistan är fortsatt standard. När en sökning har träffar kan
den öppnas som ett CSS-baserat fullskärmslager med lägena Lista och
Nodnätverk. Båda läser samma atomärt fastställda och redan rangordnade
`traffar`-snapshot.

Nodnätverket använder ett separat URL-ankare. Relationer beräknas endast från
normaliserade och deduplicerade gemensamma värden i `projekt`, `kontexter` och
`amnen`. Alla kandidater bedöms före taket tolv. Ordningen är gemensamma
projekt, därefter kontexter, därefter ämnen och sist postens befintliga index i
`traffar`. Samma semantiska nodkontroller visas som Stjärnbild eller Relationer.
Det finns ingen fri fysik eller varaktig animationsloop i Nodnätverket.

På trånga skärmar är Relationer förvalt. Stjärnbild används bara när den ryms.
Bakgrunden är inert medan lagret är öppet. Escape stänger först fullskärmen och
återför fokus utan att rensa frågan.

## Tangentbord

| Tangent | Handling |
|---|---|
| `/` | fokus i sökrutan |
| `Ctrl+K`, `Cmd+K` | rensa allt och fokusera |
| `↑` `↓` | flytta markeringen |
| `Home`, `End` | första respektive sista träffen |
| `Enter` | öppna i ny flik |
| `Ctrl+Enter` | öppna i samma flik |
| `Shift+Enter` | kopiera adressen |
| `Esc` | rensa och tillbaka till himlen |

Klick på bokmärken öppnar en ny flik så att MärkR finns kvar. Det gäller även
detaljvyer, Nodnätverk, Drive-genvägar och sajtlistan.

Träffraderna är riktiga `<a>`-element, så mittenklick, högerklick och
skärmläsare fungerar som på vilken länk som helst.

### Utfällbara träffar och Drive

Varje träff har en separat informationsknapp bredvid länken. Den bygger sin
detaljpanel först när användaren öppnar den och visar postens strukturerade
facetter, närliggande bokmärken samt relevanta genvägar till Drive-mappar.
Genvägar kräver gemensamt projekt eller kombinationen gemensam kontext och
gemensamt ämne. Enbart ett gemensamt ämne räcker inte.

Länken "Drive" i horisontraden öppnar ett index över verifierade Drive-mappar,
grupperade efter verksamhetsområde. Kända föräldrarelationer visas som ett
mappträd. Samma relevansregler används för mappgenvägarna i Nodnätverkets
sidopanel. Drive-mapparna är genvägar och blir aldrig grafnoder, så nätverkets
urval, rangordning och tillstånd förblir oförändrade.

## Underhåll

Att lägga till ett bokmärke:

1. Läs `bokmarken.json`, kontrollera att url:en inte redan finns.
2. Ta bort spårparametrar ur url:en (`utm_*`, `gclid`, `fbclid`, `msclkid`, `igshid`, `mc_cid`, `mc_eid`).
3. Skriv beskrivningen utifrån vad Håkan har sagt. Har du inte läst sidan och
   han inte sagt något om innehållet: lämna fältet tomt. En påhittad
   beskrivning är värre än ingen, eftersom han litar på den om ett år.
4. Välj ett befintligt verksamhetsområde och en korrekt typ. Lägg kontext,
   projekt, ämne och period i respektive fält. Skapa inte en ny huvudkategori
   för en filtyp, organisation, termin eller ett projekt.
5. Visa hela posten för Håkan innan något skrivs.

### Sökbara beskrivningar · MARKR-SOK-001 · version 1.0.0

Gäller nya och ändrade poster samt granskade poster vid veckounderhåll.
Beskrivningen ska alltid innehålla relevanta sökord som användaren rimligen
minns: centrala egennamn, ämnen, användning och naturliga benämningar eller
synonymer, även när orden saknas i titeln. Skriv sammanhängande, källgrundad
svenska; undvik nyckelordsfyllnad och påhittade kopplingar. Taggar och facetter
kompletterar beskrivningen. Om innehållet inte kan verifieras ska bristen
markeras och komplettering återstå, inte fyllas med gissningar.

Skilj verktyget från dess innehåll: en publicerad presentation eller läsutgåva
behöver en egen direktpost när den omfattas av registreringsuppdraget.
För denna läsutgåva är Hugging Face, AI-agenter, AI-workshop, distansversion,
efterhandsvisning och läsutgåva relevanta uttryck.

Välj minst tre realistiska provsökningar, däribland ett centralt namn, ett
ämne och ett användningssätt. Kör dem i MärkR:s verkliga sökfunktion, före
publicering och mot publicerad data efteråt; varje sökning ska ge rätt URL.
Dokumentera sökorden och utfallet. Ett sparat bokmärke är inte färdigverifierat
förrän länken fungerar och dessa sökningar lyckas. Vid veckounderhåll rättas
upptäckta luckor inom befintligt mandat; osäker eller ej granskad täckning
redovisas. Regeln utökar inga publicerings- eller delningsbehörigheter.

change_set_id: CHG-1776aae7-6ef3-4165-a9ab-c04ca1f2cacd. Beslut: Håkan,
2026-09-24. Kanonisk rutin: detta avsnitt i MärkR:s README på GitHub.

Före varje push:

```bash
npm ci --ignore-scripts
node -e "JSON.parse(require('fs').readFileSync('bokmarken.json','utf8'))"
node --check app.js
npm test
```

### Publiceringsrutin

MärkR publiceras normalt som en avsiktlig, atomär commit direkt till `main`
genom den anslutna GitHubbehörigheten. Projektets faktiska historik och
tillgängliga anslutningar ska kontrolleras innan ett saknat hjälpprogram
beskrivs som ett publiceringshinder.

1. Läs aktuell `main`, senaste commit och ändringsomfånget.
2. Kontrollera att endast avsedda filer ingår.
3. Kör JSONkontroll, syntaxkontroll och hela testsviten.
4. Skapa GitHubblobbar och jämför varje blob SHA med lokal `git hash-object`.
5. Skapa ett träd ovanpå aktuell `main`, därefter en commit med aktuell
   huvudcommit som förälder.
6. Flytta `main` endast som fast forward.
7. Återläs commit och kritiska filer från GitHub.
8. Kontrollera den publicerade GitHub Pages versionen separat.

Ett saknat verktyg, exempelvis `gh`, betyder endast att just den metoden inte
är tillgänglig. Det får inte beskrivas som att publicering är omöjlig innan den
etablerade anslutna vägen har kontrollerats.

### Planera och godkänn hela ändringspaketet

Innan någon skrivning eller fråga om godkännande ska den som utför arbetet:

1. Läsa aktuell `main` och den publicerade datan. Kontrollera ägare,
   offentlighet, stabila id:n, URL-dubbletter och samtidiga ändringar.
2. Lista hela det minsta nödvändiga ändringspaketet. En ny bokmärkespost
   kan kräva både `bokmarken.json` och justerade regressionstester, exempelvis
   aktuella antal och avgränsning av historiska corpus. Historiska facit ska
   inte skrivas om för att dölja ett nytt fel.
3. Skilja på nödvändiga filer och frivilliga utökningar. Ett kort i
   `sites.html` är en separat utökning om uppdraget bara gäller bokmärkesposten.
   Låt den filen vara orörd när den inte ingår.
4. Kontrollera mandat för varje planerad extern skrivning innan paketet
   skickas. Vid behov, be om ett samlat konkret godkännande för berörda
   filer och ändringar, inte flera successiva frågor om redan kända behov.
5. Bevara tidigare uttryckliga godkännanden för samma åtgärd och omfattning.
   Redovisa att en helfilsskrivning tekniskt återger befintligt innehåll.
   Kontrollera särskilt att äldre offentliga poster förblir oförändrade och
   att inga nya privata länkar eller uppgifter följer med.
6. Efter ett stopp: kontrollera utfallet innan någon upprepning. Försök inte
   igen genom en annan skrivväg. Ett nytt försök förutsätter relevant ny
   evidens eller tillåtelse; kvarstående stopp ska beskrivas exakt.

Detta är en arbetsrutin, inte ett generellt publiceringsmedgivande eller ett
undantag från åtkomst- och säkerhetskontroller. Ändringar utanför det
godkända paketet kräver egen bedömning. Kör hela testsviten mot slutpaketet,
publicera atomärt när alla nödvändiga steg är tillåtna och återläs både
repot och de tre verkliga sökfrågorna på den publicerade sidan.

## Tre gestalter för samma nätverk

Verksamhetsområden och facetter visas på tre sätt, med besläktade former
så att det syns att det är samma sak:

| Läge | Gestalt |
|---|---|
| Himlen, tom sökning | Åtta verksamhetsområden och två ämnesingångar |
| Bandet "I träffarna" | Mässingsprick plus monospace-etikett, samma språk i komprimerad form |
| Områdesindexet | Kort i fast ordning med beskrivning och antal |

Träffraderna visar titel och kompakt metadata. En mässingsfärgad pil fäller ut hela beskrivningen och befintliga detaljer, även i fullskärmslistan. Beskrivningarna ingår fortfarande i sökningen. Kategorinoderna räknas från hela träffmängden, ligger bredvid listan på breda skärmar och kan fällas ut i kompakt läge. Samma färger markerar träffarna. Reducerad rörelse visar färgerna samtidigt utan puls.
Träffraderna visar högst fyra taggetiketter plus ett diskret `+n` med resten
i `title`, så att raden aldrig växer till en taggmatta.

## Design

Sot som botten, papper som text, mässing som enda accent. Estetiken är
stjärnkartans, inte neonens: ett astronomiskt instrument i mässing mot natthimmel.
Serif i titlarna, systemets sans i brödtext, monospace i maskintext. Inget i
gränssnittet kräver hover, alla träffytor är minst 44 px, fokusmarkeringen är
synlig och `prefers-reduced-motion` stänger av all rörelse.


## Aktuell utgåva och tidigare versioner

Beslut 2026-11-11, CHG-f69f2366-b601-48e2-adec-7d2b221a9e2e.

En resurs behåller samma post-id. `url` öppnar den avsiktligt valda aktuella versionen, helst genom en stabil aktuelladress. Versionsnummer får aldrig automatiskt avgöra vilken experimentversion som ska visas.

Det valfria objektet `versioner` har `aktuell`, `tidigare` (lista), `notering`, `loggUrl` och `kallhistorikUrl`. Varje äldre post har `version`, `datum`, `url`, `reservUrl` och `notering`. I informationspanelen visas **Tidigare versioner / säkerhetskopior**, infällt från början. En ny utgåva kräver bevarad, provad föregående visningsversion och matchande PDF innan huvudpekaren flyttas. Källhistorik märks separat som återställningsunderlag. Ingen historik fabriceras när direkt öppningsbara äldre versioner saknas. Ägarbeslut om gallring gäller fortsatt.

[Forskningsbildens metod](https://github.com/hktcr/gaia-tools/blob/main/forskningsbilder/METOD.md) och [poängkompressionens erfarenhetslogg](https://github.com/hktcr/gaia-tools/blob/main/moten/ai-2026-11-11/presentation/LOGG.md) ger bakgrund.

## Lektionskort

Under **Lektionskort** i sidfoten kan du läsa in din egen privata JSON-fil.
Sök sedan till exempel på ett datum i formen ÅÅÅÅ-MM-DD, D/M eller D månad
och vid behov en klassbeteckning. Varje träff är ett utfällbart pass med
öppna- och kopieralänkar. Vanliga bokmärken påverkas inte.
Lektionsfiler läggs aldrig i bokmarken.json eller i publiceringsrepot.
Filen läses enbart i fliken, lagras inte på webbplatsen och glöms vid omladdning.
Länkar till privata resurser behåller sin ursprungliga åtkomstkontroll.

Filformat: `{"format":"markr-lektionskort-1","kort":[{"datum":"2031-12-01","klass":"BJKA2-29","tid":"12.55","titel":"Exempel","lankar":[{"namn":"Exempellänk","url":"https://example.com/","atkomst":"publik"}]}]}`.
