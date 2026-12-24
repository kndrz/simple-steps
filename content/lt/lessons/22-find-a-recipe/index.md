---
# Faktai (ne mokinio tekstas):
# - Paieškos puslapiai apmokamus rezultatus žymi savo žodžiu: „Google“ – „Remiama“ (matyta 2026-12-15; 2026-12-20
#   ir 2026-12-24 kompiuteris to pamatyti negalėjo: „Google“ atsakė patikra arba „JavaScript“ puslapiu).
# - Slapukų langas: „Google“ jį rodo naršyklei, neprisijungusiai prie „Google“ (ES): „Prieš pereinant į „Google““,
#   mygtukai „Atmesti viską“ / „Priimti viską“ (gyvas google.com, hl=lt, 2026-12-18, 2026-12-20). Žodį
#   „Atmesti viską“ pasako mygtukas „Atidaryti“ (locales/lt.json › meta.cookieWindows).
# - DI atsakymas virš rezultatų („AI Overviews“): „Google“ pagalbos puslapis jį rodo Lietuvai ir lietuvių
#   kalbai (https://support.google.com/websearch/answer/14901683, skaityta 2026-12-24), todėl 3 žingsnyje – viena
#   eilutė apie jį. Ar jis rodomas paieškai „obuolių pyragas be kiaušinių“, tikrame telefone nematyta.
# - Kelias atgal (3 žingsnis): kompiuteryje ← viršuje kairėje; „iPhone“ „Safari“ – ‹ apačioje kairėje;
#   „Chrome“ „Android“ telefone savo rodyklės neturi – telefono grįžimas (perbraukti nuo krašto arba „Atgal“).
# - 2026-12-24, perrašyta („See, Do, Your own, Test“): 8 → 4 žingsniai. Be „Try it“ (jis vidurinį laukelį
#   žymėjo kaip klaidą, o tikrame google.com rašoma būtent ten), be skaitymo žingsnių apie naršyklę, adreso
#   eilutę ir ką rašyti, be „Edge“ ir „Bing“, be own:. Adresai ….example – išgalvoti.
# Visi paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/search/): phone-search.svg
# (laukelis viduryje ir paieškos klavišas), back-*.svg (kelias atgal kiekvienam įrenginiui, iš buvusio recipe.svg),
# results-phone.svg (reklamos žyma ir rezultatas po ja).
id: 22-find-a-recipe
status: published
order: 22
group: internet
reviewed: 2026-12-24
title: Raskite receptą internete
summary: Įrašykite kelis žodžius, praleiskite reklamą ir atverkite tinkamą receptą. Tada – savo paieška.
minutes: 5
recipe: how-to
level: everyday
teaches: [web-search]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti google.com**. Pirmiausia atsivėrė langas apie slapukus? Paspauskite **Atmesti viską**.
  - 'Į laukelį viduryje parašykite, ko ieškote, pavyzdžiui: **obuolių pyragas be kiaušinių**. Paspauskite paieškos mygtuką.'
  - Rezultatai su užrašu **Remiama** yra reklamos. Praleiskite juos ir atverkite rezultatą žemiau.
  - Ne tas? Grįžkite atgal ir atverkite kitą.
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
      - text: '**Remiama** · Kepimo formos nuo 4,99 € · parduotuve.example'
        why: Reklama, ne receptas.
        good: false
      - text: Obuolių pyragas be kiaušinių, 50 minučių · receptai.example
        why: Šis tinka – būtent tai, ko ieškojote.
        good: true
      - text: 25 obuolių pyragai · kepiniai.example
        why: Per platu – reikės ilgai ieškoti, kuris be kiaušinių.
        good: false
  - title: Suraskite tą patį
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      Nukopijuokite paieškos žodžius ir atverkite „Google“.
    prompt: obuolių pyragas be kiaušinių
    there: Ten įklijuokite į laukelį viduryje (1), spauskite paieškos mygtuką klaviatūroje (2) ir atverkite receptą be žymos **Remiama**.
    image:
      src: media/shared/search/phone-search.svg
      alt: 'Paieškos puslapis telefone. 1 – apibrėžtas ilgas laukelis puslapio viduryje, jame įklijuoti žodžiai. 2 – apibrėžtas klavišas su didinamuoju stiklu klaviatūros apačioje dešinėje.'
    tip: 'Įklijuoti telefone: palaikykite pirštą laukelyje ir spauskite **Įklijuoti**. Kompiuteryje: spustelėkite laukelį, „Ctrl“ ir „V“ („Mac“ – „Cmd“ ir „V“), tada „Enter“.'
  - title: Ne tas? Grįžkite ir atverkite kitą
    kind: do
    only: [android]
    text: |
      Perbraukite nuo ekrano krašto į vidurį arba spauskite telefono mygtuką „Atgal“. Atverkite kitą receptą ir palyginkite abu.

      Viršuje gali būti DI atsakymas. Jis patogus, bet gali klysti.
    image:
      src: media/shared/search/back-android.svg
      alt: 'Recepto puslapis „Android“ telefone. Apibrėžta rodyklė, kuri perbraukia nuo kairiojo ekrano krašto į vidurį.'
    tip: Rezultatų sąrašas lieka, tad galite atverti ir trečią.
  - title: Ne tas? Grįžkite ir atverkite kitą
    kind: do
    only: [iphone]
    text: |
      Spauskite ‹ apačioje kairėje. Atverkite kitą receptą ir palyginkite abu.

      Viršuje gali būti DI atsakymas. Jis patogus, bet gali klysti.
    image:
      src: media/shared/search/back-iphone.svg
      alt: 'Recepto puslapis „iPhone“ telefone. Apibrėžtas mygtukas ‹ ekrano apačioje kairėje.'
    tip: Rezultatų sąrašas lieka, tad galite atverti ir trečią.
  - title: Ne tas? Grįžkite ir atverkite kitą
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Spauskite ← viršuje kairėje. Atverkite kitą receptą ir palyginkite abu.

      Viršuje gali būti DI atsakymas. Jis patogus, bet gali klysti.
    image:
      src: media/shared/search/back-computer.svg
      alt: 'Recepto puslapis kompiuterio naršyklėje. Apibrėžta rodyklė ← viršuje kairėje, prieš adreso eilutę.'
    tip: Rezultatų sąrašas lieka, tad galite atverti ir trečią.
  - title: Dabar – jūsų paieška
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      Parašykite tris dalykus: ko ieškote, kur ir ką norite sužinoti. Pavyzdžiui: „vaistinė Utena darbo laikas“.
    there: Ten parašykite žodžius laukelyje, spauskite paieškos mygtuką, praleiskite **Remiama** (1) ir atverkite rezultatą žemiau (2).
    image:
      src: media/shared/search/results-phone.svg
      alt: Telefonas su paieškos rezultatų sąrašu, šalia padidinta jo viršutinė dalis. 1 – tamsi pirmojo rezultato žyma, prie jo raudonas kryžiukas. 2 – antrasis rezultatas, apibrėžtas, su žalia varnele.
    tip: Rašybos klaidos nesvarbu – paieška dažniausiai supranta.
---
