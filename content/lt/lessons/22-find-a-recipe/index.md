---
# Faktai (ne mokinio tekstas):
# - Nuo 2025-10-13 „Google“ teksto reklamas grupuoja po vienu užrašu („Sponsored results“, su mygtuku jas paslėpti;
#   https://blog.google/products/ads-commerce/google-search-sponsored-results-label/). Lietuviško užrašo dar niekas
#   nematė (docs/ui-labels.md), todėl žingsniai tinka abiem atvejams: užrašas prie rezultato arba vienas virš kelių.
# - Paieškos puslapiai apmokamus rezultatus žymi savo žodžiu: „Google“ – „Remiama“ (matyta 2026-12-15; 2026-12-20
#   ir 2026-12-24 kompiuteris to pamatyti negalėjo: „Google“ atsakė patikra arba „JavaScript“ puslapiu).
# - Slapukų langas: „Google“ jį rodo naršyklei, neprisijungusiai prie „Google“ (ES): „Prieš pereinant į „Google““,
#   mygtukai „Atmesti viską“ / „Priimti viską“ (gyvas google.com, hl=lt, 2026-12-18, 2026-12-20). Žodį
#   „Atmesti viską“ pasako mygtukas „Atidaryti“ (locales/lt.json › meta.cookieWindows).
# - DI atsakymas virš rezultatų („AI Overviews“): „Google“ pagalbos puslapis jį rodo Lietuvai ir lietuvių
#   kalbai (https://support.google.com/websearch/answer/14901683, skaityta 2026-12-24), todėl 3 žingsnio tip – viena
#   eilutė apie jį. Ar jis rodomas paieškai „obuolių pyragas be kiaušinių“, tikrame telefone nematyta.
# - Kelias atgal (3 žingsnis): kompiuteryje ← viršuje kairėje; „iPhone“ „Safari“ – ‹ apačioje kairėje;
#   „Chrome“ „Android“ telefone savo rodyklės neturi – telefono grįžimas (perbraukti nuo krašto arba „Atgal“).
# - 2026-12-24, perrašyta („See, Do, Your own, Test“): 8 → 4 žingsniai. Be „Try it“ (jis vidurinį laukelį
#   žymėjo kaip klaidą, o tikrame google.com rašoma būtent ten), be skaitymo žingsnių apie naršyklę, adreso
#   eilutę ir ką rašyti, be „Edge“ ir „Bing“, be own:. Adresai ….example – išgalvoti.
# Visi paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/search/): search-both.svg
# (laukelis viduryje ir paieškos klavišas: telefonas ir kompiuteris, nes 2 žingsnis bendras visiems įrenginiams), back-*.svg (kelias atgal kiekvienam įrenginiui, iš buvusio recipe.svg),
# results-phone.svg ir results-computer.svg (reklamos žyma ir rezultatas po ja; telefonui ir kompiuteriui).
# - 2026-12-25, 20-asis ėjimas: trumpojoje versijoje nebėra slapukų eilutės (ją jau sako Atidaryti mygtukas),
#   „užrašas **Remiama**“ (piešinyje jis – tamsi žyma be žodžių), paskutinis žingsnis – atskirai telefonui ir kompiuteriui.
id: 22-find-a-recipe
status: published
order: 22
group: internet
reviewed: 2026-12-24
title: Raskite receptą internete
summary: Įrašykite kelis žodžius, praleiskite reklamą ir atidarykite tinkamą receptą. Tada – savo paieška.
minutes: 5
recipe: how-to
level: everyday
teaches: [web-search]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti google.com**.
  - 'Į laukelį viduryje parašykite, ko ieškote, pavyzdžiui: **obuolių pyragas be kiaušinių**. Paspauskite paieškos mygtuką.'
  - Rezultatai su užrašu **Remiama** yra reklamos. Užrašas būna prie rezultato arba virš kelių rezultatų – tada reklamos yra visi po juo. Praleiskite juos ir atidarykite rezultatą žemiau.
  - Ne tas? Grįžkite atgal ir atidarykite kitą.
open: https://www.google.com
explain:
  image: media/shared/explain/market-stalls.svg
  alt: Žmogus prie trijų turgaus prekystalių prašo sriubos. Ant pirmojo prekystalio – maža vėliavėlė ir raudonas kryžiukas. Antrasis prekystalis geltonas, virš jo žalia varnelė.
  lines:
    - Ieškoti internete – tarsi turgaus salės duryse paklausti sriubos.
    - Visi prekystaliai, kuriuose yra sriubos, išsirikiuoja jums, geriausi – priekyje.
    - Pirmasis prekystalis už savo vietą sumokėjo ir iškabino mažą vėliavėlę, kuri tai sako. Tai reklama.
    - Praeikite pro jį. Gera sriuba dažniausiai būna prie kito prekystalio.
steps:
  - title: Kuris rezultatas tinka?
    kind: read
    text: Ieškojome „obuolių pyragas be kiaušinių“. Štai trys rezultatai.
    compare:
      - text: '**Remiama** · Kepimo formos nuo 4,99 € · pirk.example'
        why: Reklama, ne receptas.
        good: false
      - text: Obuolių pyragas be kiaušinių, 50 minučių · skanu.example
        why: Šis tinka – būtent tai, ko ieškojote.
        good: true
      - text: 25 obuolių pyragai · kepam.example
        why: Per platu – reikės ilgai ieškoti, kuris be kiaušinių.
        good: false
  - title: Suraskite tą patį
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      Nukopijuokite žodžius ir atidarykite „Google“.
    prompt: obuolių pyragas be kiaušinių
    there: Ten įklijuokite (1), spauskite paiešką (2), atidarykite receptą be užrašo **Remiama**.
    image:
      src: media/shared/search/search-both.svg
      alt: 'Telefonas ir kompiuterio naršyklė. Abiejuose 1 – apibrėžtas laukelis puslapio viduryje su įklijuotais žodžiais. 2 – telefone klavišas su didinamuoju stiklu, kompiuteryje – „Enter“.'
    tip: 'Įklijuoti telefone: palaikykite pirštą laukelyje ir spauskite **Įklijuoti**. Kompiuteryje: spustelėkite laukelį, „Ctrl“ ir „V“ („Mac“ – „Cmd“ ir „V“), tada „Enter“.'
  - title: Ne tas? Grįžkite ir atidarykite kitą
    kind: do
    only: [android]
    text: |
      Perbraukite nuo ekrano krašto į vidurį arba spauskite telefono mygtuką „Atgal“. Atidarykite kitą receptą ir palyginkite abu.
    image:
      src: media/shared/search/back-android.svg
      alt: 'Recepto puslapis „Android“ telefone. Apibrėžta rodyklė, kuri perbraukia nuo kairiojo ekrano krašto į vidurį.'
    tip: Rezultatų viršuje gali būti DI atsakymas. Jis patogus, bet gali klysti.
  - title: Ne tas? Grįžkite ir atidarykite kitą
    kind: do
    only: [iphone]
    text: |
      Spauskite ‹ apačioje kairėje. Atidarykite kitą receptą ir palyginkite abu.
    image:
      src: media/shared/search/back-iphone.svg
      alt: 'Recepto puslapis „iPhone“ telefone. Apibrėžtas mygtukas ‹ ekrano apačioje kairėje.'
    tip: Rezultatų viršuje gali būti DI atsakymas. Jis patogus, bet gali klysti.
  - title: Ne tas? Grįžkite ir atidarykite kitą
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Spauskite ← viršuje kairėje. Atidarykite kitą receptą ir palyginkite abu.
    image:
      src: media/shared/search/back-computer.svg
      alt: 'Recepto puslapis kompiuterio naršyklėje. Apibrėžta rodyklė ← viršuje kairėje, prieš adreso eilutę.'
    tip: Rezultatų viršuje gali būti DI atsakymas. Jis patogus, bet gali klysti.
  - title: Dabar – jūsų paieška
    kind: do
    only: [android, iphone]
    open: {url: https://www.google.com, name: Google}
    text: |
      Parašykite tris dalykus: ko ieškote, kur ir ką norite sužinoti. Pavyzdžiui: „vaistinė Utena darbo laikas“.
    there: Ten ieškokite savo žodžiais, praleiskite rezultatus su užrašu **Remiama** (1) ir atidarykite rezultatą žemiau (2).
    image:
      src: media/shared/search/results-phone.svg
      alt: Telefonas su paieškos rezultatų sąrašu, šalia padidinta jo viršutinė dalis. 1 – tamsi pirmojo rezultato žyma, prie jo raudonas kryžiukas. 2 – antrasis rezultatas, apibrėžtas, su žalia varnele.
    tip: Rašybos klaidos nesvarbu – paieška dažniausiai supranta.
  - title: Dabar – jūsų paieška
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com, name: Google}
    text: |
      Parašykite tris dalykus: ko ieškote, kur ir ką norite sužinoti. Pavyzdžiui: „vaistinė Utena darbo laikas“.
    there: Ten ieškokite savo žodžiais, praleiskite rezultatus su užrašu **Remiama** (1) ir atidarykite rezultatą žemiau (2).
    image:
      src: media/shared/search/results-computer.svg
      alt: Kompiuterio naršyklė su paieškos rezultatų sąrašu. 1 – tamsi pirmojo rezultato žyma, prie jo raudonas kryžiukas. 2 – antrasis rezultatas, apibrėžtas, su žalia varnele.
    tip: Rašybos klaidos nesvarbu – paieška dažniausiai supranta.
---
