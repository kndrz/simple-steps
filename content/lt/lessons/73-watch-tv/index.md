---
# Paslaugų pamoka: praleista laida visuomeninio transliuotojo svetainėje. Ne mokinio tekstas.
# Kodėl ši pamoka: žmonės praleidžia mėgstamas laidas; LRT mediateka nemokama ir be prisijungimo.
# Faktai (https://www.lrt.lt/mediateka, skaityta 2026-12-25 per paiešką, puslapis neatidarytas naršykle):
# meniu „Paieška“, „Tiesiogiai“, „Programa“, „TV laidų sąrašas“, „Filmai“, „Serialai“; prisijungti
# neprašoma; yra programėlė („Parsisiųsti programėlę“). Kaip „Programa“ rodo ankstesnes dienas, nematyta,
# todėl unverified:. Svetainę atveria site.config.yaml › countrySites › publicTv; forkas įrašo savo šalies
# transliuotoją ten, o meniu žodį – 3 žingsnio tip (country:).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/tv/*.svg).
id: 73-watch-tv
status: published
order: 302
group: services
reviewed: 2026-12-25
unverified: "Svetainė skaityta tik kaip tekstas: kaip atrodo paieška, grotuvas ir ankstesnių dienų programa, tikrame ekrane niekas nematė"
title: Pažiūrėkite praleistą laidą internetu
summary: Praleidote mėgstamą laidą? Visuomeninio transliuotojo svetainėje ją pažiūrėsite nemokamai, kada patogu.
minutes: 3
recipe: how-to
level: everyday
teaches: [watch-tv-online]
skills: {watch-tv-online: Pažiūrėti laidą transliuotojo svetainėje}
platforms: [android, iphone]
short:
  - '{{#if countrySites.publicTv.url}}Atidarykite {{countrySites.publicTv.name}} – visuomeninio transliuotojo vaizdo svetainę.{{else}}Atidarykite visuomeninio transliuotojo vaizdo svetainę.{{/if}}'
  - Paspauskite didinamąjį stiklą ir įrašykite laidos pavadinimą.
  - Paspauskite trikampį, tada keturis kampus – vaizdas užpildys ekraną.
  - Svetainė nemokama – kortelės joje neprašo.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 tip: the name of the schedule in the broadcaster's menu
steps:
  - title: Raskite laidą
    kind: do
    away: true
    open: {url: https://www.google.com, name: Google, site: publicTv}
    text: '{{#if countrySites.publicTv.url}}Atidarykite {{countrySites.publicTv.name}}.{{else}}Atidarykite „Google“ ir susiraskite visuomeninio transliuotojo vaizdo svetainę.{{/if}} Viršuje paspauskite didinamąjį stiklą (1). Įrašykite laidos pavadinimą ir paspauskite ją sąraše (2).'
    image:
      src: media/shared/tv/tv-search.svg
      alt: 'Du telefonai su vaizdo svetaine. 1 – viršuje dešinėje apibrėžtas didinamasis stiklas. 2 – po paieškos laukeliu apibrėžta pirmoji laida su trikampiu.'
    tip: Prisijungti dažniausiai nereikia. Laidų sąrašą rasite ir meniu.
  - title: Paleiskite ir padidinkite
    kind: do
    away: true
    text: Paspauskite trikampį ant paveikslėlio (1). Kad vaizdas užpildytų ekraną, paspauskite keturis kampus apačioje dešinėje (2).
    image:
      src: media/shared/tv/tv-play.svg
      alt: 'Du telefonai. 1 – ant tamsaus paveikslėlio apibrėžtas baltas apskritimas su trikampiu. 2 – po vaizdu dešinėje apibrėžtas keturių kampų ženklas.'
    tip: Telefoną pasukite gulsčiai – vaizdas bus didesnis. Grįžti atgal padės tie patys kampai.
  - title: Praleidote? Ieškokite pagal dieną
    kind: do
    away: true
    text: Neprisimenate pavadinimo? Atidarykite laidų programą, pasirinkite dieną (1) ir paspauskite laidą (2).
    image:
      src: media/shared/tv/tv-schedule.svg
      alt: 'Telefonas su programa. 1 – dienų eilutėje apibrėžta antroji, mėlyna diena. 2 – sąraše apibrėžta laida su trikampiu.'
    tip: LRT svetainėje programa meniu vadinasi „Programa“. Ne kiekviena laida lieka svetainėje – kai kurias galima žiūrėti tik tiesiogiai.
---
Svetainė nemokama. Jei kas nors prašo kortelės „laidai pažiūrėti“, tai ne transliuotojas.
