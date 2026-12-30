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
# Visi paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/search/): search-phone.svg
# ir search-computer.svg (2 žingsnis kiekvienam įrenginiui: laukelis viduryje, telefone padidintas paieškos klavišas, kompiuteryje „Enter“; abu iškirpti iš buvusio search-both.svg), back-*.svg (kelias atgal kiekvienam įrenginiui, iš buvusio recipe.svg),
# results-phone.svg (reklamos žyma ir rezultatas po ja).
id: 22-find-a-recipe
status: published
order: 22
group: internet
reviewed: 2026-12-24
title: Raskite receptą internete
summary: Įrašykite kelis žodžius, praleiskite reklamą ir atidarykite tinkamą receptą. Tada ieškokite to, ko reikia jums.
minutes: 5
recipe: how-to
level: everyday
teaches: [web-search]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti google.com**. Pirmiausia atsidarė langas apie slapukus? Paspauskite **Atmesti viską**.
  - 'Į laukelį viduryje įrašykite, ko ieškote, pavyzdžiui: **obuolių pyragas be kiaušinių**. Paspauskite paieškos mygtuką.'
  - Rezultatai su žyma **Remiama** yra reklamos. Žyma būna prie rezultato arba virš kelių rezultatų – tada visi rezultatai po ja yra reklamos. Praleiskite juos ir atidarykite rezultatą žemiau.
  - Ne tas? Grįžkite atgal ir atidarykite kitą.
open: https://www.google.com
explain:
  image: media/shared/explain/market-stalls.svg
  alt: Žmogus prie trijų turgaus prekystalių prašo sriubos. Ant pirmojo prekystalio – maža vėliavėlė ir raudonas kryželis. Antrasis prekystalis geltonas, virš jo žalia varnelė.
  lines:
    - Ieškoti internete – tarsi turgaus salės duryse paklausti sriubos.
    - Visi prekystaliai, kuriuose yra sriubos, išsirikiuoja prieš jus, geriausi – priekyje.
    - Pirmasis prekystalis už savo vietą sumokėjo, todėl ant jo – maža vėliavėlė. Tai reklama.
    - Praeikite pro jį. Gera sriuba dažniausiai būna prie kito prekystalio.
steps:
  - title: Kuris rezultatas tinka?
    kind: read
    text: Ieškojome pagal žodžius „obuolių pyragas be kiaušinių“. Štai trys rezultatai.
    compare:
      - text: '**Remiama** · Kepimo formos nuo 4,99 € · pirk.example'
        why: Reklama, ne receptas.
        good: false
      - text: Obuolių pyragas be kiaušinių, 50 minučių · skanu.example
        why: Šis tinka – būtent tai, ko ieškojome.
        good: true
      - text: 25 obuolių pyragai · kepam.example
        why: Per platu – reikės ilgai ieškoti, kuris be kiaušinių.
        good: false
  - title: Suraskite tą patį
    kind: do
    only: [android, iphone]
    open: {url: https://www.google.com, name: Google}
    text: |
      Nukopijuokite žodžius ir atidarykite „Google“.
    prompt: obuolių pyragas be kiaušinių
    there: Ten įklijuokite juos (1), spauskite paieškos klavišą (2) ir atidarykite receptą be žymos **Remiama**.
    image:
      src: media/shared/search/search-phone.svg
      alt: 'Telefonas su paieškos puslapiu. 1 – apibrėžtas laukelis puslapio viduryje su įklijuotais žodžiais. Dešinėje padidinta klaviatūros apačia: 2 – apibrėžtas klavišas su didinamuoju stiklu.'
    tip: 'Norėdami įklijuoti, palaikykite pirštą ant laukelio ir spauskite **Įklijuoti**.'
  - title: Suraskite tą patį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com, name: Google}
    text: |
      Nukopijuokite žodžius ir atidarykite „Google“.
    prompt: obuolių pyragas be kiaušinių
    there: Ten įklijuokite juos (1), paspauskite Enter (2) ir atidarykite receptą be žymos **Remiama**.
    image:
      src: media/shared/search/search-computer.svg
      alt: 'Kompiuterio naršyklė ir klaviatūra. 1 – apibrėžtas laukelis puslapio viduryje su įklijuotais žodžiais, 2 – apibrėžtas klavišas Enter.'
    tip: 'Norėdami įklijuoti, spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – ⌘ Cmd), paspauskite V.'
  - title: Ne tas? Grįžkite ir atidarykite kitą
    kind: do
    only: [android]
    text: |
      Perbraukite nuo ekrano krašto į vidurį arba spauskite telefono mygtuką „Atgal“. Atidarykite kitą receptą ir palyginkite abu.
    image:
      src: media/shared/search/back-android.svg
      alt: 'Recepto puslapis „Android“ telefone. Apibrėžta rodyklė rodo braukimą nuo kairiojo ekrano krašto į vidurį.'
    tip: Rezultatų viršuje gali būti DI atsakymas. Jis patogus, bet gali būti klaidingas.
  - title: Ne tas? Grįžkite ir atidarykite kitą
    kind: do
    only: [iphone]
    text: |
      Spauskite ‹ apačioje kairėje. Atidarykite kitą receptą ir palyginkite abu.
    image:
      src: media/shared/search/back-iphone.svg
      alt: 'Recepto puslapis „iPhone“ telefone. Apibrėžtas mygtukas ‹ ekrano apačioje kairėje.'
    tip: Rezultatų viršuje gali būti DI atsakymas. Jis patogus, bet gali būti klaidingas.
  - title: Ne tas? Grįžkite ir atidarykite kitą
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Spauskite ← viršuje kairėje. Atidarykite kitą receptą ir palyginkite abu.
    image:
      src: media/shared/search/back-computer.svg
      alt: 'Recepto puslapis kompiuterio naršyklėje. Apibrėžta rodyklė ← viršuje kairėje, prieš adreso eilutę.'
    tip: Rezultatų viršuje gali būti DI atsakymas. Jis patogus, bet gali būti klaidingas.
  - title: Dabar – jūsų paieška
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      Parašykite tris dalykus: ko ieškote, kur ir ką norite sužinoti. Pavyzdžiui: „vaistinė Utena darbo laikas“.
    there: Ten ieškokite pagal savo žodžius, praleiskite reklamą su žyma **Remiama** (1) ir atidarykite rezultatą žemiau (2).
    image:
      src: media/shared/search/results-phone.svg
      alt: Telefonas su paieškos rezultatų sąrašu, šalia padidinta jo viršutinė dalis. 1 – tamsi pirmojo rezultato žyma, prie jo raudonas kryželis. 2 – antrasis rezultatas, apibrėžtas, su žalia varnele.
    tip: Rašybos klaidos nesvarbios – paieška dažniausiai supranta.
---
