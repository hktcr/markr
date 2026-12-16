# Projektkrönika, MärkR

## Levande abstract

MärkR är Håkans statiska bokmärkesarkiv på GitHub Pages. Datan i
`bokmarken.json` är den publicerade sökmotorns Single Source of Truth.
Taxonomi version 2 använder åtta fasta verksamhetsområden och separata facetter
för typ, kontext, projekt, ämne, period och livscykel. Den aktuella datan
innehåller 222 aktiva bokmärken och 13 arkiverade poster. De 32 poster som
gallrades 2026-08-10 finns i ett återställningsbart arkiv med gallringsorsaker.

Före Nordnätverksrevisionen var den verifierade produktionsrevisionen commit
`87f32c39c44a6dcc7570866c4560dca94276d21c`. Den nya revisionen bevarar
taxonomi version 2 och har en reproducerbar testmiljö med 444 kontroller.

Den 20 augusti 2026 registrerades Bildanalys som aktiv, privat ChatGPT Site.
Siten bearbetar stillbilder lokalt och länkas från sidan `sites.html`.

## Tidslinje

1. 2026-07-28, MärkR etablerades som en statisk GitHub Pages app.
2. 2026-07-29, stjärnkarta, sökning, tillgänglighet och datastädning
   stabiliserades.
3. 2026-08-10, länkar till Björnekullaskolans uppstartsdagar och kalendarium
   HT26 publicerades.
4. 2026-08-10, facetterad taxonomi version 2 infördes efter VEPgranskning.
5. 2026-08-10, 32 poster gallrades reversibelt och 182 aktiva poster
   publicerades.
6. 2026-08-20, Bildanalys lades till bland aktiva, privata ChatGPT siter.
7. 2026-08-29, fullskärm, Nordnätverk, utfällbara träffar och verifierade
   Drive-mappar infördes.
8. 2026-08-29, stjärnbildens nodpunkter skildes geometriskt från sina
   textetiketter.
9. 2026-08-29, Måleriets atlas registrerades med full beskrivning i både
   bokmärkesträdet och det samlade registret över ChatGPT siter.
10. 2026-09-02, Keywordnätverk registrerades med full beskrivning i både
    bokmärkesträdet och det samlade registret över ChatGPT siter.
11. 2026-09-03, Kontaktark registrerades med full beskrivning i både
    bokmärkesträdet och det samlade registret över ChatGPT siter.
12. 2026-09-08, Bildanalys fick en egen aktiv sökpost som länkar till den
    publicerade GitHub Pages-versionen.

## Mål

1. Göra rätt bokmärke snabbt återfinnbart genom sökning och stabila facetter.
2. Bevara dataintegritet, stabila id:n och återställningsbar historik.
3. Hålla publiceringsvägen enkel, verifierbar och oberoende av ett enskilt
   hjälpprogram.
4. Verifiera både GitHubrevisionen och den faktiskt visade GitHub Pages
   versionen.

## Beslut

1. Verksamhetsområde, typ, kontext, projekt, ämne, period och livscykel hålls
   som separata dimensioner.
2. Tidigare taggar bevaras som `legacyTaggar` under migrationen.
3. Gallring görs reversibelt med arkiv, skäl och återställningsinformation.
4. MärkR:s etablerade publiceringsväg är en atomär commit direkt till `main`
   genom ansluten GitHubbehörighet, följd av återläsning och livekontroll.

## Sessionslogg

### 2026-11-16 | Veckans mötes-, delnings- och Nautilusresurser dokumenterade

Veckokontrollen samlade de sex betydelsefulla tillägg som publicerades efter
föregående kontroll. Post 266 registrerar det källförsedda mötesunderlaget om
AI i undervisningen. Post 267 registrerar det privata Nautilus-läsindexet.
Post 268 länkar direkt till version 3 av presentationen om kompression i
skrivbedömning, med en infälld versionspanel som håller aktuell presentation,
historik och logg isär. Post 269 registrerar PromptR för öppen textdelning och
ägaradministrerade utkast. Post 270 registrerar forskningsbilden om AI som
studiekompis. Post 271 länkar till Nautilus Magazines egen webbplats och
skiljer originaltidskriften från det privata läsindexet.

Kontrollen fann att GitHub Pages fortfarande visade revisionen före post 271,
trots att senaste `main` innehöll posten och dess regressionstest. Denna
krönikerättelse startar därför en ny publicering av hela verifierade trädet.
Efter tilläggen innehåller MärkR 235 poster: 222 aktiva och 13 arkiverade.
JSON-, syntax-, facett-, livscykel- och sökregressionerna passerar 444 av 444
kontroller. Källcommits: `5698bc0`, `1e7c6d2`, `fc67bb9`, `3416787`,
`ca2a48f`, `6fd6383`, `1d58553` och `0113ca7`.

### 2026-11-09 | Kroppens korsord dokumenterat

Veckokontrollen dokumenterade ett betydelsefullt MärkR-tillägg som hade
publicerats den 5 november men saknades i projektkrönikan. Kroppens korsord
registrerades med stabilt id 265 som aktiv webbapp för repetition av 67
biologibegrepp om matens väg, matspjälkning, näring, blod, blodomlopp, lungor
och andning. Posten beskriver ledtrådar, hänvisningar till utskriftshäftet,
lokalt sparade framsteg och att Kroppens transportuppdrag låses upp när
korsordet är färdigt. Direktlänken öppnades och de riktade sökproven för
`Kroppens korsord`, `blodomloppet` och `repetition` gav den avsedda träffen.

Efter tillägget innehåller MärkR 229 poster: 216 aktiva och 13 arkiverade.
JSON-, syntax-, facett-, livscykel- och sökregressionerna passerar 403 av 403
kontroller. Källcommit: `5ee4a9021c65f9995cfc4fd4478e4f13f68e1343`.

### 2026-11-02 | Åstorps fåglar-prototyper och Morgonbrief dokumenterade

Veckokontrollen dokumenterade två betydelsefulla MärkR-tillägg som hade
publicerats efter föregående kontroll men saknades i projektkrönikan. Den 26
oktober registrerades den separata offentliga arbetsversionen för Åstorps
fåglar-prototyperna med stabilt id 263. Posten beskriver att sidorna är under
utveckling och att delar fortfarande kan sakna underlag; den skiljs därmed
tydligt från den ordinarie webbplatsen.

Den 30 oktober registrerades Morgonbrief med stabilt id 264 som aktiv webbapp
för svensk nyhetsöverblick om världen, vetenskap och AI. Beskrivningen anger
källänkar, publiceringstider och markeringar av tidsosäkerhet utan att utlova
en viss utgåva eller aktualitet. Båda direktlänkarna öppnades med HTTP 200 och
de riktade sökproven bevarar äldre träffars ordning.

Efter tilläggen innehåller MärkR 228 poster: 215 aktiva och 13 arkiverade.
JSON-, syntax-, facett-, livscykel- och sökregressionerna passerar 398 av 398
kontroller. Källcommits: `c9190d475a7111e6489dfdca57a4167920c33dd0`
och `4a71c6f73b039ed29a537b151ea18361adf3ede3`.

### 2026-10-26 | Källrättelser, SharpFrame och Nattlinjen dokumenterade

Veckokontrollen dokumenterade de betydelsefulla MärkR-ändringar som hade
publicerats efter föregående kontroll men saknades i projektkrönikan. Den 22
oktober rättades källbundna beskrivningar för Nyheter, VävR, LjudR och
Blodkrysset. Ordariums två workshopposter arkiverades och motsvarande
sajtkort markerades som borttagna. Livscykelkanon är fortsatt exakt `Aktiv`
och `Arkiverad`.

Den 24 oktober registrerades SharpFrame med stabilt id 261 och direktlänk som
aktiv webbapp för att skapa filmstopp ur fågelfilm. Posten anger formatgränsen
WebM/VP8 utan ljud och bevarar Bildanalys som separat huvudpost. Den 25
oktober registrerades Nattlinjen med stabilt id 262 som aktiv arbetsversion
och pekades därefter till den befintliga offentliga GitHub Pages-adressen
https://hktcr.github.io/nattlinjen/.

Efter ändringarna innehåller MärkR 226 poster: 213 aktiva och 13 arkiverade.
JSON-, syntax-, facett-, livscykel- och sökregressionerna passerar 387 av 387
kontroller. Källcommits: `6a38a71095775dc55a87ee84b84b2a5910cbe4d1`,
`acd8193f597a30250140401f0fbdd6b33bf7013c`,
`ccf61467c1649afd1d7f478fb4c2d7b7255c8ae3` och
`538baa2052d8864f09ddb59ae56f21f25870de5d`.

### 2026-09-08 | Bildanalys blev sökbar i MärkR

Bildanalys fanns sedan tidigare i det samlade siteregistret men saknades i
`bokmarken.json`, som är MärkR-sökningens Single Source of Truth. Därför gav
sökningen bara tematiskt besläktade träffar. En egen aktiv post lades till med
id 245, kanonisk GitHub Pages-adress, beskrivning av färgkanaler,
kulörfördelning, harmonier och lokal bildbehandling samt separata projekt- och
ämnesfacetter. Historiska sökcorpus hålls fortsatt versionslåsta och den nya
deltan har riktade regressionstester för unik post, sökbarhet och bevarad
ordning bland äldre träffar.

Händelse-id: `EVT-76041040-ae50-4507-adce-ec327810d401`.

### 2026-09-04 | Återställning efter avkortad bokmärkesfil

Commit 64d82df skrev in ett avkortat verktygssvar i bokmarken.json när
Kontaktark registrerades. Återställningen utgår från den giltiga versionen
61469a74a012bcbfba42cf6a3440c51b5bb2f712 och bevarar Kontaktark exakt
från den skadade versionens oskadade slutdel. Samtliga 207 tidigare poster
är jämförda fält för fält och i samma ordning; metadata är oförändrade.
Resultatet innehåller 208 unika ID:n och URL:er. Arkiverade poster och
siteregistret har inte ändrats.

Historiska söktester använder åter den versionslåsta beskrivningen för
post 233 från commit 4dc0e26aa7598d1f69bb10e53d7ea4894b548ab5. Dagens
beskrivning är oförändrad. Kontaktark hålls åtskild från äldre testperioder
och har egna kontroller för bevarade sökträffar och ordning. JSON- och
syntaxkontroll samt 238 av 238 regressionstester passerar före push.


### 2026-09-03 | Kontaktark

Kontaktark lades till som aktiv privat webbapp med stabilt id 244 och den
kanoniska adressen https://kontaktark-foto.hlgk.chatgpt.site. Beskrivningen
omfattar lokal bildhantering, automatiskt skapade sidor, självständig layout
per sida, fria rader och kolumner, snabblayouter, bildordning, filnamn,
EXIF-datum, sidfot, egen text samt PNG-export i 150 eller 300 DPI. Posten
placerades under Egna system och projekt och fick separata projekt- och
ämnesfacetter för Fotografi, Kontaktark, Bildurval, Layout, Utskrift,
Bildmetadata, EXIF och PNG. Samma länk lades till i det samlade siteregistret
och fick ett riktat regressionsskydd för unik post, full beskrivning och
registerkoppling.

### 2026-09-03 | Återställd post för Keywordnätverk

Vid kontroll av den publicerade korpusen upptäcktes att Keywordnätverk fanns i
siteregistret, projektkrönikan och regressionsskyddet men saknades i
`bokmarken.json`. Posten återställdes med stabilt id 243, kanonisk privat URL,
fullständig beskrivning och separata facetter för bland annat Fotografi,
Lightroom, Keywords, Metadata, Nyckelord, Bildarkiv och Kunskapshantering.
Samtliga riktade kontroller för unik post, full beskrivning, sökbarhet,
systemkoppling och bevarad ordning för äldre sökresultat passerade efter
rättelsen.

### 2026-09-02 | Keywordnätverk

Keywordnätverk lades till som aktiv privat webbapp med stabilt id 243 och en
fullständig beskrivning av sökning, lista, nodnätverk, förslag ett och två
samband bort, egna nyckelord, ordnat urval och kommaseparerad kopiering till
Adobe Lightroom Mobile. Beskrivningen redovisar även privat synkning,
revisionskontroll, återställningsbara konfliktkopior och skillnaden mellan
källbelagda, redaktionellt kuraterade och beräknade samband.

Posten placerades under Egna system och projekt och fick separata projekt och
ämnesfacetter för gAIa, Fotografi, Keywordnätverk, Bildmetadata, Nyckelord,
Lightroom, Bildarkiv och Kunskapshantering. Den verifierade ägarbegränsade
adressen lades samtidigt till i MärkRs samlade register över aktiva ChatGPT
siter. Det återstående verkliga inklistringstestet i Lightroom Mobile på Pixel
9 Pro redovisas öppet och påverkar inte länkens aktiva status.

Ändringen har ett eget regressionsskydd som kräver unik identifierare och URL,
utförlig beskrivning, systemkoppling, siteregisterpost, sökbarhet och bevarad
ordning för samtliga äldre sökresultat.

### 2026-08-29 | Måleriets atlas

Måleriets atlas lades till som aktiv privat webbapp med stabilt id 241 och en
fullständig beskrivning av innehåll, pedagogik, bildvisning, kunskapsstruktur,
väktargrindar, länkverifiering och daglig utveckling. Posten placerades under
Egna system och projekt och fick separata projekt och ämnesfacetter för bland
annat konsthistoria, måleri, bildanalys och lärande. Den lades också till i
MärkRs samlade register över aktiva ChatGPT siter.

Ändringen verifierades som en separat atlasdelta så att äldre versionslåsta
FotoR och Drivetester förblev historiskt korrekta. Testsviten passerade 184 av
184 kontroller och bekräftade unik URL, unik identifierare, full beskrivning,
sökbarhet och bevarad ordning för äldre träffar.

### 2026-08-29 | Fullskärm, Nordnätverk och FotoR

**Bakgrund och syfte**

Håkan ville behålla MärkRs kompakta sökträffar men också kunna öppna sökningen
i ett adaptivt fullskärmsläge och förstå närbesläktade bokmärken genom det
etablerade nordiska stjärnkartsspråket. Samtidigt skulle FotoR få en verklig
Analysinkorg för `FOTO_001: Triangles of people`.

**Utfört**

1. Fullskärmen fick lägena Lista och Nordnätverk med samma atomära
   träffsnapshot och oförändrad sökrankning.
2. Relationer härleds endast ur gemensamma projekt, kontexter och ämnen.
3. Samma semantiska nodkontroller växlar deterministiskt mellan Stjärnbild och
   Relationer utan fri fysik eller varaktig animationsloop.
4. Fokus, inert bakgrund, Escape, nollresultat och ankare som försvinner ur en
   ny sökning fick uttryckliga tillståndskontrakt.
5. FotoR:s verifierade Analysinkorg lades till som post 234. Ingen tom
   originaldestination skapades.
6. Måndagens veckounderhåll av MärkR fördes in i det befintliga `☕ Dagsnav 08`.
7. Det felaktigt använda namnet Melker korrigerades till MärkR i samtliga nya
   systemfiler, Swarm-protokoll och schemalagda rutiner.
8. Varje sökträff fick en separat, semantiskt riktig informationsknapp. Panelen
   byggs först vid öppning och visar alla facetter, närliggande bokmärken samt
   relevanta mappgenvägar.
9. Horisontraden fick ett Driveindex med sju verifierade mappar i fyra
   verksamhetsområden. FotoR visas som ett verifierat träd i tre nivåer:
   FotoR, `FOTO_001: Triangles of people` och Analysinkorg.
10. Nordnätverket fick relevanta Drive-genvägar i sidopanelen. Mapparna är
    aldrig grafnoder och påverkar därför inte träffsnapshot eller relationstak.
11. Linjernas ändpunkter fick egna synliga nodpunkter. Etiketterna placeras
    ovanför, nedanför eller vid sidan av punkterna beroende på skärmläge. Även
    centralnodens punkt ligger nu exakt i linjernas gemensamma möte.

**Verifieringsbevis**

1. Reproducerbar installation med låst `jsdom` 26.1.0.
2. Testsviten passerade 169 av 169 kontroller.
3. Kodinvarians bevisades mot fryst pre-FotoR-data.
4. Corpusförändringen bevisades separat. Äldre URL:ers matchstatus och relativa
   ordning bevarades, och både hela träffarrayen och de första 60 kontrollerades.
5. Drive-länken till Analysinkorgen provöppnades och pekade på rätt rollmapp.
6. GitHubrevisionen publicerades som en atomär fast-forward till `main`,
   återlästes och kontrollerades separat på GitHub Pages.
7. En verklig webbläsarkontroll upptäckte att CSS överstyrde `hidden` på
   fullskärmsknappen före sökning. Regeln korrigerades i commit
   `6443f57664fccdd5d138ef62268f14cccd1fd8ff` och återprovades live.
8. Liveflödet verifierade att knappen är dold före sökning, synlig efter
   sökning, att FotoR-resultatet öppnas i Lista, att en `gaia`-sökning ger 12
   dokumenterade relationer av 35 träffar, att Stjärnbild använder samma 12
   kontroller samt att Stäng bevarar frågan och återför fokus.
9. Ett separat Drivedelta låser de sex nya mapparna, deras ordning och deras
   inverkan på sökresultaten utan att skriva över det historiska FotoR-facitet.
10. Testerna verifierar unik identifiering, kanoniska Drive-adresser,
    mapphierarki utan cykler, lat detaljrendering, fokuskontrakt, 44-pixelytor
    och att Nordnätverkets grafdata förblir oförändrade.

**Öppet**

Verklig visuell kontroll på flera fysiska webbläsare och enheter ingår i den
fortsatta användningsverifieringen. Den automatiserade matrisen täcker
responsiv layout, tangentbord, reducerad rörelse och tillståndskontrakten.

### 2026-08-22 | Tågspanaren avvecklad

**Bakgrund och syfte**

Håkan bad att Tågspanaren skulle tas bort ur MärkR och att den publicerade
tjänsten skulle stängas.

**Utfört**

1. Den aktiva bokmärkesposten med id 228 togs bort ur `bokmarken.json`.
2. Posten sparades i ett återställningsbart avvecklingsarkiv med skäl och
   återställningsvillkor.
3. ChatGPT Siten ersattes av en statisk avvecklingssida utan tågdata,
   platsåtkomst eller prognoser.
4. Tåg- och spår-API-rutterna togs bort ur den publicerade versionen.

**Verifieringsbevis**

1. MärkR innehåller 191 aktiva bokmärken och ingen aktiv post för Tågspanaren.
2. Avvecklingsarkivet innehåller den tidigare posten med id 228.
3. Sites version 13 publicerades med deploymentstatus `succeeded`.
4. Site-testpaketet gav 5 av 5 PASS.

**Öppet**

Sites saknar en funktion för att radera eller avpublicera projektet helt.
Adressen visar därför en avvecklingssida med `noindex`, medan tidigare
versioner bevaras i projektets historik.

### 2026-08-20 | Bildanalys registrerad

**Bakgrund och syfte**

Håkan bad att den VEPgranskade bildanalys-siten skulle sparas med en tydlig
beskrivning i MärkR.

**Utfört**

1. Den verifierade Sites-adressen lades till bland aktiva siter.
2. Beskrivningen redovisar lokal behandling, relevanta scopes och metadata.
3. RAW-stödet märktes som experimentellt och skilt från sensorvärden.
4. Siten märktes som privat eftersom åtkomsten är begränsad till ägaren.
5. MASTER-registret och gAIas checksummeverifierade återställningspaket
   uppdaterades i samma arbetsomgång.

**Verifieringsbevis**

1. Publicerad Site: `https://bildanalys.hlgk.chatgpt.site`
2. Sites version 2 och deploymentstatus `succeeded`.
3. Tre VEP-perspektiv gav PASS.
4. Appens testpaket gav 9 av 9 PASS.
5. Webbläsarfixturer för 16-bitars PNG, alpha, Display P3 och EXIF-orientering
   1 till 8 gav 11 av 11 PASS.

**Öppet**

Post-auth RAW-verifiering, verklig iPad Safari och Fuji X-E5 RAF återstår och
redovisas som öppna punkter i Bildanalys verifieringsrapport.

### 2026-08-10 | Taxonomi, gallring och återfunnen publiceringsväg

**Bakgrund och syfte**

MärkR:s kategorier blandade tidigare ämne, organisation, format och projekt.
Håkan godkände en VEPgranskad facetterad struktur och bad därefter om gallring
av både säkra och sannolika borttagningskandidater.

**Utfört**

1. Åtta stabila verksamhetsområden och separata facetter infördes.
2. Alla 214 poster migrerades först reversibelt med bevarade id:n, URL:er och
   legacytaggar.
3. 32 godkända gallringskandidater flyttades till återställningsbart arkiv.
4. Den aktiva datan verifierades till 182 unika poster.
5. Hela gränssnittet passerade 33 av 33 tester.
6. Publiceringen stoppades först felaktigt med hänvisning till att `gh`
   saknades.
7. Håkan hänvisade till MärkR:s tidigare historik. Git historiken visade att
   gAIa återkommande hade publicerat via ansluten GitHubbehörighet.
8. Samma fungerande väg användes. Commit, data och GitHub Pages återlästes.

**Beslut och lärdomar**

1. Ett saknat hjälpprogram blockerar en metod, inte automatiskt uppgiften.
2. Projektspecifik, verifierad exekveringshistorik ska kontrolleras före ett
   generellt blockeringspåstående.
3. Publiceringssanning har tre lager: lokal kandidat, GitHubrevision och live
   sida. Varje lager kräver eget bevis.
4. Håkans motsägande observation är en stoppsignal som ska leda till ny
   evidensinhämtning, inte försvar av den första slutsatsen.

**Verifieringsbevis**

1. GitHubcommit:
   `a4b54929d97cec865a1bf41d4bd99656547ee3a0`
2. Aktiva poster vid GitHubåterläsning: 182.
3. Arkiverade poster vid GitHubåterläsning: 32.
4. Testresultat: 33 av 33.
5. GitHub Pages: 182 aktiva poster och taxonomi version 2.

**Öppna frågor**

Inga blockerande frågor för denna revision.

**Nästa session**

Använd README:s publiceringsgrind före nästa MärkRändring och kontrollera
projektkrönikan vid varje större datamigrering eller gallring.

*Signatur: gAIa 🌲 2026-08-10*


## 2026-09-09: Enzymjakten 3D i MärkR

Håkans mandat: lägg in spelet efter att statuskontroll visat att det saknades. Post 246, URL https://enzymjakten-3d.hlgk.chatgpt.site, komplett beskrivning, undervisningsämnen och projekten PEPSIN/NO79. Hela posten visad före skrivning. Tillagd både i sökdatakällan och i sajtlistan. Historiska testkorpusar avgränsade före nytillskottet; frysta facit bevarade och egna sökprov kontrollerar nytillskott och äldre träffordning.

Workstream WS-9f63c5e3-7270-488e-b44b-4c956f89feb3; event EVT-b92d8418-c6f8-464e-9488-d9cf307821e9. Huvudkrönika https://drive.google.com/file/d/1c5gcTDT82TCl3pneLupbvMvQ9ZfD1wRW/view ; spelprojekt https://drive.google.com/file/d/1yr3erqxpVppyUlz6lPCqas9mmUEg3lFq/view .

## 2026-09-09: Färgateljén i MärkR

Håkans mandat: registrera den privat publicerade färghjulssajten enligt MärkR:s rutiner. Hela postförslaget visades och godkändes före skrivning. Post 247, URL https://fargateljen.hlgk.chatgpt.site, har en utförlig beskrivning av färgval, färgkoder, harmonier, varianter, SVG-export och WCAG-kontrast. Avgränsningen HSL i sRGB, inte pigmentblandning, anges uttryckligen.

Posten lades till i `bokmarken.json` med typ Webbapp, område Egna system och projekt samt projekten gAIa, FotoR och Färgateljén. Sökproven omfattar namn, färghjul, komplementära, triadiska, färgteori och projektfiltret FotoR. Historiska facit bevarades genom en tidsmässigt avgränsad testkorpus. JSON, JavaScript och hela testpaketet verifierades; 276 av 276 tester passerade. Funktionsrevision: `438eaddf425250ddfdab49451b35e75df563685b`.

Workstream WS-7e3e175d-9b2c-450e-9fc6-960f8261907c; event EVT-b458f3fc-0dfc-4460-bdd3-868c1e259f94. Huvudkrönika https://drive.google.com/file/d/1c5gcTDT82TCl3pneLupbvMvQ9ZfD1wRW/view .



## 2026-09-12: Ljusbord registrerat

På Håkans uppdrag kontrollerades URL-identitet och befintligt register. Ljusbord saknades och tillförs som post 248, Webbapp under Egna system och projekt, med projekten gAIa, Fotografi och Ljusbord. Fullständig post visades före skrivning. Sajtöversikten får motsvarande kort. Beskrivningen gäller befintlig funktionalitet; den pågående beställningen av fullskärm och VEP-utveckling redovisas inte som färdig funktion.

Event EVT-80920cf5-4461-4cc5-b14c-dbb7d91ae891, workstream WS-912f0904-16b2-56aa-aca4-c8a4534ca208. [Huvudkrönika](https://drive.google.com/file/d/1c5gcTDT82TCl3pneLupbvMvQ9ZfD1wRW/view), [fotokrönika](https://drive.google.com/file/d/1tKuVhvDDOOlHAs8ZSTxBnrQn1J49Rr8x/view). Tester och publiceringskvitto återförs dit efter exekvering. Historiska testkorpusar avgränsas från den nya posten; befintliga poster och appkod bevaras.


## 2026-09-19: National Geographic Archive kompletterat

Håkan bad att lägga till arkivet enligt rutinerna. Det fanns redan som post 142 utan beskrivning och ämnen. Samma ID, tilläggsdatum och historiska taggar bevaras. URL uppdateras från /landing till den officiellt länkade rotadressen https://archive.nationalgeographic.com/. Posten får källgrundad beskrivning samt Fotografi, Fotojournalistik, Bildberättande, Tidskriftsarkiv, Geografi, Natur, Historia och Kultur. Befintligt område Allmän kunskap och referens och typen Webbplats behålls. Inga projektkopplingar antas. Därmed ingår den även i den befintliga fotoingången. Övriga 212 poster är oförändrade.

Källa: [National Geographics internationella åtkomstguide](https://www.nationalgeographic.com/pages/article/getdigitalaccess), läst 2026-09-19. Den beskriver nummer från 1888 och framåt samt inloggning med kopplad prenumeration. Arkivläsaren gav fel i webbverktyget, så läsning bakom inloggning är inte verifierad. Fullständig post presenterades före ändring.

Historiska prov bevarar postens gamla värden i befintlig versionsfixtur; fotoingångens aktuella antal ökar från 10 till 11. Publicerings- och slutkvitto återförs till [huvudkrönikan](https://drive.google.com/file/d/1c5gcTDT82TCl3pneLupbvMvQ9ZfD1wRW/view). [Spårregister](https://drive.google.com/file/d/1SgFQiwAkzKSxgTenF0GuwJPaPd1vrI15/view).

workstream_id: WS-807dc11d-fd0e-4321-a0b7-98d305231485; event_id: EVT-df0e3cce-2656-4280-86bc-e36a6bbe93ec. Evidens: användaruppdrag, återlästa original och officiell åtkomstguide. Signatur: gAIa.


## 2026-09-22: gAIa Presenter registrerat

Håkan bad att kontrollera om appen finns i MärkR med beskrivning och lägga till den om den saknas. Namn och URL saknades i både sökdata och sajtlista. Post 250 tillför gAIa Presenter med den kanoniska adressen https://gaia-presenter.hlgk.chatgpt.site, typ Webbapp, område Egna system och projekt och projekten gAIa, LEKTOR och gAIa Presenter. Beskrivningen omfattar Markdown, bildspel med bilder och separat manus, talarvy med timer, publikfönster, molnsparning samt gAIa-paket och HTML-export. Hela postens innehåll visades före skrivning. Ägarprivat åtkomst bevaras; ingen laserfunktion utlovas i beskrivningen.

Samma post finns i sajtlistan. Alla 213 tidigare poster bevaras fält för fält och i samma ordning; 214 poster totalt. Den nya posten undantas från frysta historiska testkorpusar. JSON, syntax och hela testsviten kontrolleras före publicering; publicerings- och slutkvitto återförs till [huvudkrönikan](https://drive.google.com/file/d/1c5gcTDT82TCl3pneLupbvMvQ9ZfD1wRW/view) och [LEKTOR](https://drive.google.com/file/d/1q-YYp0aIU7GKGafeLvAxqWHxLKfMAQ2q/view).

workstream_id: WS-1cfccb1c-d75a-4953-9519-aa355b5f0903; event_id: EVT-810fe9c9-1e32-4b5c-9859-2ac9a40eb67e. Evidens: användaruppdrag, aktuell data och faktisk användning av appen. Signatur: gAIa.


## 2026-09-23 | Mobilstyrning i gAIa Presenter tillagd

- event_id: EVT-09f456b2-3075-4295-b078-82d53b75b23c; workstream_id: WS-1cfccb1c-d75a-4953-9519-aa355b5f0903; relaterat WS-3790e59d-1112-4d38-833a-ea3e101b2f89.
- Håkan har uttryckligen godkänt omsparning av befintlig bokmärkesfil och krönika i detta offentliga arkiv med den tidigare visade mobilgenvägen. Godkännandet följer på två automatiska avvisningar och omfattar denna konkreta ändring; ingen vidare åtkomst eller delning ändras.
- Ny post251: gAIa Presenter · mobilstyrning, https://gaia-presenter.hlgk.chatgpt.site/remote . Samma ChatGPT-konto som datorn, öppen talarvy, stora framåt/bakåtknappar, bildöversikt med direktval, svart skärm, timer och rörelsereglage. Alla214 äldre poster bevaras fält för fält, i samma ordning. Inga URL-dubbletter.
- gAIa Presenter är redan publicerad som webbversion8, källcommit dca774cbc6d538ea63b8839c0b9401b070ee0faa. Senaste presentationen heter ”Hugging Face · När AI börjar handla · R15b” och är en separat sparad molnpresentation. Mobilanslutning och faktisk bildväxling till talarvyn observerades i föregående pass. Appens privata åtkomst är oförändrad.
- Föreskrivna kontroller godkända för exakt dessa bokmärkes- och testindata: installation enligt låsfil, JSON, JavaScript och284/284tester. Ny post undantas från frysta historiska testkorpusar. Endast bokmarken.json, test.mjs och denna krönika ändras. Återläsning och Pages-status följs upp i huvudkrönikan.
- Återpekare: [app](https://gaia-presenter.hlgk.chatgpt.site/) ↔ [workshoporiginal](https://drive.google.com/file/d/1QYoqP6Bz53vQEwrPP60DrHennYS84X0k/view) ↔ [huvudkrönika](https://drive.google.com/file/d/1c5gcTDT82TCl3pneLupbvMvQ9ZfD1wRW/view). Signatur: gAIa.


## 2026-09-28 | Historiska corpus efter VUX-arkivering

Veckounderhållet fann sex reproducerbara testfel efter att posterna 222–225
arkiverades den 24 september. Den aktuella bokmärkesdatan var korrekt, men de
historiska FotoR- och Drive-corpusen rekonstruerades från dagens arkiverade
versioner. Därför bröts deras versionshashar och de historiska sökproven för
`#Aktiv` tappade fyra träffar.

De fyra senast aktiva versionerna har lagts till i den befintliga
versionsfixturen. Dagens arkiverade poster, livscykelkanon och sökdata har inte
ändrats. JSON, JavaScript och hela testsviten verifierades efter rättelsen;
291 av 291 tester passerade.

workstream_id: WS-c8d6982e-3021-5dc9-a78c-0c113f338e8a;
event_id: EVT-1fa66a96-0a2b-4f69-9c52-863bdc00f30a. Evidens: commit
`8c50af640c17c4360ff75ae6c27f572c89b1c9cb`, dess förälder och reproducerbar
testkörning. Signatur: gAIa.


## 2026-09-30 | Pepsinlaborationens instruktion registrerad

Post 254 registrerar det befintliga Google-dokumentet ”Instruktion
Pepsinlaboration extern lab-rapport” som en aktiv dokumentpost under Skola och
undervisning. Den källgrundade beskrivningen omfattar pepsin, matspjälkning,
protein, koagulerad äggvita, syror, vattenbad och laborationsrapport. Dokumentet
är kopplat till Björnekullaskolan samt projekten NO79 och HT26KROPP.

Direktlänken och dokumentinnehållet återlästes 2026-10-05. Sökproven `pepsin`,
`matspjälkning` och `labbrapport` träffar rätt post. JSON, JavaScript och hela
testsviten är verifierade; 298 av 298 tester passerar. Den ursprungliga
publiceringscommitten är `7db4d26fa1abc50cba3fcd5df5ff15cfc316a597`.

workstream_id: WS-c8d6982e-3021-5dc9-a78c-0c113f338e8a;
event_id: EVT-0f7e4e24-de7e-4ac3-9c84-9d1a22645602. Signatur: gAIa.


## 2026-10-15 | Avgränsad gallring och arkivvisning

Sju godkända poster (86, 192, 169, 217, 120, 119 och 135) får livscykel
Arkiverad. De fyra redan arkiverade workshopposterna 222–225 är oförändrade.
Aktiva bokmärken är nu förvalt visningsomfång. Ett märkt val visar alla
poster eller endast arkivet, synkat mellan kompakt sökning och fullskärm.
Arkiverade länkar får textmarkeringen Arkiverad och dämpad grågul ton.

Alla 218 poster, deras ordning och alla övriga postfält bevaras. Aktiva vyn
har 207 poster och arkivet 11. Dokumentadresser och avsnittslänkar är
oförändrade. [Arkiveringsloggen](ARKIVERING_2026-10-15.md) beskriver beslut,
skäl och återställning utan att skriva över senare ändringar.

Verifiering: tidigare baslinje 298/298 och utökad testsvit 340/340.
Webbläsarkontroller omfattar 1440×900, 390×844, 320×568 och 844×390,
arkivfilter, fullskärm, tangentbord, bevarade länkmål och mobil layout.
Arkivmarkeringens textkontrast är 7,69:1; grågul titel på mörk bakgrund
minst 8,05:1 i de kontrollerade normala och markerade lägena.
Historiska sökfacit bevaras; endast återställningen av tidigare livscykel
läggs till för de sju posterna i historiska testcorpus.


### Samordnat tillägg efter uttryckligt helfilsgodkännande

Håkan godkände publicering av berörda hela MärkR-filer med tre korsord och
kretsloppsanimationen, efter att tidigare korsordsarbete hade pausats.
Godkännandet gäller denna samlade ändring; apparnas åtkomst ändras inte.
Färsk main var fortfarande f2698f0 och saknade alla fyra länkarna.

- 255: Matens väg, version 9, 48 ord om matspjälkning och stegvis hjälp; offentlig.
- 256: Blodkrysset, version 4, 35 ord om blod, hjärta och blodkärl, häfte s. 14–18; privat med ägaråtkomst.
- 257: Andningskrysset, version 1, 20 ord om lungor, andning och gasutbyte, häfte s. 19–21; privat med ägaråtkomst.
- 258: Blodomloppet, animation av stora och lilla kretsloppet med klaffnamn, segelklaffar och fickklaffar; offentlig GitHub Pages-länk.

Alla fyra är aktiva webbappar i Skola och undervisning, med kontexten
Björnekullaskolan, projekten NO79 och HT26KROPP och perioden HT26. Samma
länkar finns i webbappöversikten. Totalt finns nu 222 poster, varav 211
aktiva och 11 arkiverade. Översiktens fyra gamla workshopkort ligger i en
stängd arkivsektion med textstatus och grågul ton, med länkar och historik kvar.
Korsordens fullständiga kvalitetsgranskning anges uttryckligen som återstående.

Sites bekräftar de tre angivna versionerna och publicerad respektive privat
åtkomst. Kretsloppslänken gav HTTP 200 och sidkoden innehöll båda klaffbegreppen.
Den automatiska HTTP-läsningen av Matens väg gav 403 trots att Sites angav
publicerad version 9 med offentlig åtkomst; faktisk spelkvalitet sluttestas
inte i denna bokmärkesändring.

Samlad slutkontroll före publicering: 363/363 tester och 71/71
webbläsarkontroller passerar, inklusive tre sökfraser per nytillkommen länk.
JSON, syntax, låst beroendeinstallation och diffkontroll är godkända.


## 2026-10-19 | Sökbarhet för två privata naturgränssnitt

Post 259, Birds Britannica, och post 260, SkOF:s organisationskarta,
registrerades den 16 oktober i commit
`caf852af0d3f2a19de7683724b5f72b25557c157`. Båda länkarna var aktiva och
fanns i webbappöversikten, men deras beskrivningar var tomma och ändringen
saknade post i projektkrönikan.

Veckounderhållet kompletterade endast verifierade uppgifter från de två
privata Sites-objektens metadata. Birds Britannica beskrivs som ett sökbart
bokarkiv och läsrum med fulltext, artvägar och markerade textosäkerheter.
SkOF-gränssnittet beskrivs som en interaktiv karta över organisation,
personer, grupper och roller med källbelägg. Åtkomst, URL:er, område, typ,
livscykel och övriga facetter ändrades inte.

Sökproven `birds britannica`, `bokarkiv` och `fulltext` samt `skof`,
`interaktiv karta` och `personer roller` ska träffa respektive post utan att
ändra äldre träffars ordning. Regressionsskyddet läggs i den reproducerbara
testsviten. Rättelsen följer MARKR-SOK-001 och återför den betydelsefulla
ändringen till projektkrönikan.


## 2026-11-10 | Nautilus läsindex registrerat

På Håkans uttryckliga uppdrag registreras den nya ägarprivata Siten som post 267 i bokmarken.json och i aktiva sites.html. Hela posten visades före skrivning. Beskrivningen anger fritextsökning, datumfilter, introduktioner och ordmatchat ämnesnätverk samt metadataosäkerheter och privat åtkomst. Inget fulltextarkiv eller automatisk webbuppdatering utlovas. Äldre InfraNodus-post bevaras. Webbversion 1 har native succeeded-kvitto, commit cfdafa64b351e460300d7b0ddf7fd112f623f9f9. Mobilprov återstår i appens eget spår.

Sökprov: Nautilus, vetenskapstidskriften och artikelindex. Historiska facit bevaras och nya posten undantas från frysta corpus. Alla tidigare poster ska vara identiska. Resultat och livekvitto förs till huvudkrönikan efter publicering.

workstream_id: WS-86238bff-6a44-454f-a1a8-968c297b8ebf; event_id: EVT-ba1e6e5c-228a-4134-9cdc-06d8110775d0. [Läsindex](https://nautilus-lasindex.hlgk.chatgpt.site) ↔ [huvudkrönika](https://drive.google.com/file/d/1c5gcTDT82TCl3pneLupbvMvQ9ZfD1wRW/view) ↔ [Sites-MASTER](https://drive.google.com/file/d/1HeGrqRM4CX8knrLja7KT8qpmn-eJbjGR/view). Signatur gAIa.


## 2026-11-11 | Forskningsbilder och versioner

workstream_id: WS-c2698ab2-9031-478e-b06b-a87d0d725320. event_id: EVT-905c2d75-544d-4c4e-92b8-751c86b6e79a. change_set_id: CHG-f69f2366-b601-48e2-adec-7d2b221a9e2e.

På Håkans uppdrag införs en infälld versionspanel i sökträffarnas information. Huvudlänken öppnar aktuell utgåva. Tidigare visningsversioner, deras PDF och källhistorik hålls isär. Inga falska reservlänkar skapas. Post 268 behåller version 3 och får erfarenhetslogg om att sammanvägningen måste förtydligas före ny användning. Tidigare gallringsbeslut respekteras. Ny post 270 registrerar AI som studiekompis med stabil aktuelladress. Övriga poster och frysta testfacit bevaras.

Verifiering: 440/440 jsdom-regressioner, inklusive gamla sökordningar, nya sökord, detaljpanel, äldre version med matchande PDF samt säker textrendering och URL-validering. Syntetisk äldre version används endast i test, inte i produktionsdata. Verklig Chrome- och responsiv kontroll redovisas i huvudkrönikans slutkvitto. Lokal webbläsarstart och filvisning hindrades av körmiljön.

[Forskningsbild](https://hktcr.github.io/gaia-tools/forskningsbilder/ai-studiekompis/) ↔ [metod](https://github.com/hktcr/gaia-tools/blob/main/forskningsbilder/METOD.md) ↔ [huvudkrönika](https://drive.google.com/file/d/1c5gcTDT82TCl3pneLupbvMvQ9ZfD1wRW/view).


## 2026-11-23 | Veckounderhåll och facettkanon

Veckounderhållet återför de betydelsefulla registerändringarna sedan föregående
kvitto: Bärnstenens långa resa (272), Laddningar och urladdningar (273),
blixtillustrationen (274), Malmöpanelens privata stödanteckningar (275),
Flocklabbet (276) samt Vinterobservatoriets tre klasslänkar A1, D1 och E1
(278–280). Den kortvariga nodnätverksposten 277 är avpublicerad och finns inte
i det aktuella registret eller sökresultaten.

Kontrollen fann ett deterministiskt taxonomifel i post 274: den nya typen
`Illustration` låg utanför MärkR:s etablerade typkanon. Posten är en direktlänk
till en SVG-fil och klassas därför om till den befintliga typen `Dokument`;
URL, titel, beskrivning och övriga facetter bevaras. Testsviten låser nu de åtta
verksamhetsområdena, de tolv etablerade typerna och livscyklerna Aktiv och
Arkiverad samt förbjuder att en indirekt Drive-yta kallas Originalarkiv.

FotoR-kedjan 235 → 236 → 234 återlästes i Drive. Analysinkorgen var tom, så
ingen bildid- eller originalpekare behövde följas. Samtliga åtta aktiva
mappgenvägar öppnades skrivskyddat. JSON, JavaScript och hela testsviten
verifierades efter rättelsen.

workstream_id: WS-c8d6982e-3021-5dc9-a78c-0c113f338e8a;
event_id: EVT-markr-veckounderhall-20261123. Evidens: färsk `main`,
Drive-återläsning och reproducerbar testkörning. Signatur: gAIa.

- 2026-11-25: Söklistan visar bara den klickbara titeln och detaljpilen; hela adressen, ID och kategorierna ligger under pilen. Fullskärm använder samma kategorier och filter som vanlig sökning. Färgbandet växlar tydligare på träffar med flera kategorier; vid minskad rörelse visas alla färger statiskt.

- 2026-11-25: Portalens sökfält fick två genvägar: fullskärm och kategoriurval. Båda kan öppnas utan föregående sökning och använder samma sökning och filter som tidigare.

- Portalbakgrund: lugn toning av befintliga kopplingar och nodprickar, utan drift i färdig layout. Etiketter, klickytor och kategoridata är oförändrade. Minskad rörelse ger stillbild.

## 2026-11-26 | Två övningskryss i ellära och magnetism

På uttrycklig beställning lades två offentliga, fristående NO-webbappar till i Skola och undervisning: Gnistkrysset (281, 38 ord) och El- och magnetismkrysset (282, 49 ord). Båda har direktlänk, egen beskrivning, ämnesfacetter och kort i siteregistret. Inga tidigare bokmärken ändrades. [Versionsbundet bygge och testrecept för båda kryssen](https://github.com/hktcr/gaia-play/tree/2764408dab25347fb8e5da715f24b443a7685eb5/gnistkrysset).


## 2026-11-30 | Veckounderhåll och tre inventeringsbilder

Sedan föregående veckokvitto har MärkR fått Spark Crossword (283) samt tre
offentliga inventeringsbilder: råkbon i Åstorp 2026 (284), kornsparv i Skåne
(285) och backsvala i Skåne (286). Inventeringsposterna är aktiva webbappar i
Natur och fältarbete med källgrundade beskrivningar och separata ämnesfacetter.
Deras publika GitHub Pages-adresser öppnades vid veckokontrollen.

Kontrollen fann ingen avvikelse i `bokmarken.json`, men den reproducerbara
testsvitens historiska FotoR- och Drive-corpus räknade felaktigt in de sex
senare posterna 281–286. Rekonstruktionen av corpuset före Enzymjakten
avgränsas nu med den stabila id-gränsen före post 246 i stället för en lista
som behövde utökas för varje ny post. De versionslåsta hashvärdena och
sökutfallen ändras inte.

FotoR-kedjan 235 → 236 → 234 återlästes i Drive. Analysinkorgen var tom, så
ingen bildid eller originalpekare behövde följas. Samtliga åtta aktiva
mappgenvägar öppnades skrivskyddat. JSON, JavaScript och hela testsviten
verifierades efter rättelsen.

workstream_id: WS-c8d6982e-3021-5dc9-a78c-0c113f338e8a;
event_id: EVT-markr-veckounderhall-20261130. Evidens: färsk `main`,
Drive-återläsning och reproducerbar testkörning. Signatur: gAIa.

## 2026-12-01 | Kretsprojektorn och frisläppta NP-kort

Tillagda under Skola och undervisning: [Kretsprojektorn](https://hktcr.github.io/gaia-tools/kretsprojektor/) samt [NP-kort för ellära och magnetism](https://hktcr.github.io/gaia-tools/np-ellara/) med sju sökbara djuplänkar. Två källänkar per kort, direkt till rätt sida i prov och bedömningsanvisning. Tidigare bokmärken bevarades.

### 2026-12-01 · Vattenanalogin i NO

- Vattenanalogin har en separat sökpost och en sajtöversiktslänk. Sökord: vattenanalogi, interaktiv demonstration, parallellkoppling, ström, spänning och resistans.
- Kretsprojektorns registrerade beskrivning anger nu flera kretsstorlekar.

## 2026-12-07 | Veckounderhåll, lektionskort och nya NO-resurser

Sedan föregående veckokvitto har MärkR fått posterna 287–302: utskriftsmallar
för kalenderinlägg, Skolinspektionens rapport 2026:082, tre lärarkopior av
Vinterobservatoriet samt Kretsprojektorn, sju djuplänkade NP-kort,
Vattenanalogin och Magnetprojektorn. De nytillkomna publika adresserna
öppnades med HTTP 200. Lärarkopiorna behåller sina avgränsade ingångar och
beskrivs uttryckligen som förhandsvisningar, inte elevkalendrar.

MärkR har också fått lokal sökning efter privata lektionskort via klass och
datum. Filen läses endast i den aktuella fliken, privata länkar överförs inte
och felaktiga eller dubbla kort avvisas. Veckounderhållet fann att den
fristående regressionssviten för detta flöde inte ingick i `npm test`.
Testkommandot omfattar därför nu både huvudsvitens 483 kontroller och den
fristående lektionskortssviten.

Registerkontrollen gav 265 unika id:n och URL:er: 252 aktiva och 13
arkiverade poster, åtta etablerade områden, tolv etablerade typer samt endast
livscyklerna Aktiv och Arkiverad. Ingen indirekt Drive-yta kallas
Originalarkiv. FotoR-kedjan 235 → 236 → 234 återlästes skrivskyddat;
Analysinkorgen var tom och krävde därför ingen spårning av bildid eller
originalpekare. Samtliga åtta aktiva Drive-mappar kunde listas.

workstream_id: WS-c8d6982e-3021-5dc9-a78c-0c113f338e8a;
event_id: EVT-markr-veckounderhall-20261207. Evidens: färsk `main`,
Drive-återläsning, HTTP-kontroll och reproducerbar testkörning. Signatur:
gAIa.

### Driftavvikelse vid kvittoskrivning

Skrivningen av veckokvittot till Drive-objektet
`1Q_cClrq7WhvuVPnjzwKyv_zGyQFkC5wq` gjordes inte. Objektet heter fortfarande
`DAGSNAV_DRIFT.json`, men färsk råhämtning visar 1 281 798 byte Markdown med
en Dagsnav-krönika som startinnehåll och utan `state.markr`; MIME-typen är
`text/markdown`, senast ändrad 2026-12-06 20.40.17 UTC. Bekräftad följd är att
veckans verifierade commit och lyckadtid inte kan sammanfogas med den
föreskrivna staten utan risk för dataförlust. Bekräftad orsak till
skrivstoppet är den saknade statstrukturen; orsaken till att objektets innehåll
och typ har ändrats är okänd. Två läsförsök av revisionslistan gav
`Mcp error -32603: Internal error`. Nästa steg är att återställa en verifierad
driftbas via Drive-versionhistoriken eller ange en ny kanonisk statfil och
sedan återföra detta event-id. Senaste lyckadpunkt flyttades inte.


## 2026-12-16 Kopiera länk från sökträff
MARKR-SOK-001 / EVT-20261216-MARKR-KOPIERA. Kedjeikonen i vanlig lista och helskärmslista kopierar hela bokmärkesadressen. Bock vid framgång, manuell kopiering vid nekad åtkomst. Lokalt DOM-test med simulerat urklipp och äldre testdata kontrollerade två träffar per vy, bibehållen sökning, detaljknapp och reservväg. [Huvudkrönika](https://drive.google.com/open?id=1c5gcTDT82TCl3pneLupbvMvQ9ZfD1wRW).
