---
# Paslaugų pamoka: praleista laida visuomeninio transliuotojo svetainėje. Ne mokinio tekstas.
# Kodėl ši pamoka: žmonės praleidžia mėgstamas laidas; LRT mediateka nemokama ir be prisijungimo.
# Faktai (https://www.lrt.lt/mediateka, skaityta 2026-12-25 per paiešką, puslapis neatidarytas naršykle):
# meniu „Paieška“, „Tiesiogiai“, „Programa“, „TV laidų sąrašas“, „Filmai“, „Serialai“; prisijungti
# neprašoma; yra programėlė („Parsisiųsti programėlę“). Kaip „Programa“ rodo ankstesnes dienas, nematyta,
# todėl unverified:. Svetainę atveria site.config.yaml › countrySites › publicTv; forkas įrašo savo šalies
# transliuotoją ten, o meniu žodį – 3 žingsnio tip (country:).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/tv/*.svg); puslapiai be įrenginio rėmo, kad tiktų telefonui ir kompiuteriui.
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
platforms: [android, iphone, windows, mac, chromebook]
short:
  - '{{#if countrySites.publicTv.url}}Atidarykite visuomeninio transliuotojo vaizdo įrašų svetainę – {{countrySites.publicTv.name}}.{{else}}Atidarykite visuomeninio transliuotojo vaizdo įrašų svetainę.{{/if}}'
  - Paspauskite didinamąjį stiklą ir įrašykite laidos pavadinimą.
  - Paspauskite trikampį, tada keturis kampus – vaizdas užpildys ekraną.
  - Svetainė nemokama – kortelės joje neprašo.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 tip: the name of the schedule in the broadcaster's menu
steps:
  - title: Raskite laidą
    kind: do
    open: {url: https://www.google.com, name: Google, site: publicTv}
    text: '{{#if countrySites.publicTv.url}}Atidarykite transliuotojo svetainę {{countrySites.publicTv.name}}.{{else}}Atidarykite „Google“ ir raskite visuomeninio transliuotojo vaizdo įrašų svetainę.{{/if}} Viršuje paspauskite didinamąjį stiklą (1). Įrašykite laidos pavadinimą ir sąraše paspauskite laidą (2).'
    image:
      src: media/shared/tv/tv-search.svg
      alt: 'Du vaizdo įrašų svetainės ekranai. 1 – viršuje dešinėje apibrėžtas didinamasis stiklas. 2 – po paieškos laukeliu apibrėžta pirmoji laida su trikampiu.'
    tip: Prisijungti dažniausiai nereikia. Laidų sąrašą rasite ir atidarę meniu.
  - title: Paleiskite ir padidinkite
    kind: do
    text: Paspauskite trikampį ant paveikslėlio (1). Kad vaizdas užpildytų ekraną, paspauskite keturis kampus apačioje dešinėje (2).
    image:
      src: media/shared/tv/tv-play.svg
      alt: 'Svetainės puslapis su tamsiu vaizdu. Šalia padidintas vaizdas: 1 – apibrėžtas baltas apskritimas su trikampiu. Žemiau – padidinta vaizdo apačia, kai jis rodomas: 2 – dešinėje apibrėžtas keturių kampų ženklas.'
    tip: Vaizdą sumažinsite paspaudę tuos pačius kampus. Pasukite telefoną gulsčiai – vaizdas bus dar didesnis.
  - title: Praleidote laidą? Ieškokite pagal dieną
    kind: do
    text: Neprisimenate pavadinimo? Viršuje paspauskite meniu (1) ir atidarykite laidų programą. Pasirinkite dieną (2), pagal laiką raskite laidą ir ją paspauskite (3).
    image:
      src: media/shared/tv/tv-schedule.svg
      alt: 'Svetainės programa. Šalia padidinta jos viršutinė dalis: 1 – viršuje apibrėžtas meniu ženklas, trys brūkšneliai. 2 – dienų eilutėje apibrėžta antroji, mėlyna diena. 3 – sąraše apibrėžta laida su trikampiu.'
    tip: LRT svetainės meniu ji vadinasi „Programa“. Ne kiekviena laida lieka svetainėje – kai kurias galima žiūrėti tik tiesiogiai.
---
Svetainė nemokama. Jei kas nors prašo kortelės „laidai pažiūrėti“, tai ne transliuotojas.
