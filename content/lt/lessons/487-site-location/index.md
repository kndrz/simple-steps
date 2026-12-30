---
# Saugumo pamoka: svetainė „Chrome“ naršyklėje klausia „… nori: Žinoti jūsų vietovę“ – pasirinkti, ar leisti, ir kaip
#   pakeisti atsakymą. Ne mokinio tekstas.
# Kodėl ši pamoka: parduotuvių, žemėlapių ir paštomatų svetainės klausia, kur esate; žmonės arba spaudžia pirmą mygtuką,
#   arba bijo kiekvieno klausimo. Kaimynės: 88 (svetainių pranešimai), 156 (programėlių leidimai telefone), 39
#   (žemėlapis telefone).
# Faktai (skaityta 2026-12-28):
# - „Chromium“ lietuvių vertimų failai (components/strings/components_strings_lt.xtb ir
#   chrome/app/resources/generated_resources_lt.xtb, šaka main; žodžiai rasti pagal angliškų pranešimų ID): „… nori:“,
#   „Žinoti jūsų vietovę“, mygtukai „Leisti lankantis svetainėje“, „Leisti šį kartą“, „Niekada neleisti“; skydelis
#   „Žiūrėti svetainės informaciją“ su eilute „Vietovė“; „Nustatymai“, „Privatumas ir sauga“, „Svetainės nustatymai“.
# - „Google Maps“ kompiuteryje: vietos mygtukas (taikinys) apačioje dešinėje, virš mastelio mygtukų.
# Paveikslėliai – piešiniai be žodžių (media/shared/sitelocation/).
id: 487-site-location
status: published
unverified: "klausimas ir svetainės skydelis nupiešti pagal „Chromium“ tekstus, ne pagal ekrano nuotrauką"
order: 756
group: safe
reviewed: 2026-12-28
title: Svetainė nori „žinoti jūsų vietovę“? Pasirinkite, ar leisti
summary: „Chrome“ klausia, ar svetainė gali žinoti, kur esate. Žemėlapiui tai praverčia, naujienoms – ne. Atsakymą visada galite pakeisti.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [site-location]
skills: {site-location: Leisti ar neleisti svetainei žinoti jūsų vietą}
platforms: [windows, mac, chromebook]
short:
  - Svetainė klausia, ar gali žinoti, kur esate? Po adreso eilute matysite tris mygtukus.
  - Žemėlapiui ar paštomatų paieškai tinka „Leisti šį kartą“.
  - Svetainei, kuriai to nereikia, rinkitės „Niekada neleisti“.
  - Persigalvojote? Spustelėkite ženklą adreso eilutės kairėje ir išjunkite jungiklį „Vietovė“.
steps:
  - title: Kaip atrodo klausimas
    kind: read
    text: Po adreso eilute atsiranda nedidelis langas. Jame matyti svetainės adresas, žodis „nori:“ ir „Žinoti jūsų vietovę“ (1). Žemiau – trys mygtukai (2).
    image:
      src: media/shared/sitelocation/ask.svg
      alt: 'Kompiuteris su parduotuvės puslapiu ir nedideliu langu po adreso eilute. 1 – apibrėžta eilutė su vietos ženklu. 2 – apibrėžti trys mygtukai vienas po kito.'
  - title: Kurį mygtuką rinktis
    kind: read
    text: Naujienų svetainė nori žinoti, kur esate. Kurį mygtuką spustelite?
    compare:
      - text: Leisti lankantis svetainėje
        why: Ji matys jūsų vietą kaskart užėjus. Naujienoms to nereikia.
        good: false
      - text: Niekada neleisti
        why: Tinka. Naujienas skaitysite ir taip.
        good: true
    tip: Žemėlapiui ar paštomatų paieškai tinka „Leisti šį kartą“. Kitą kartą svetainė vėl paklaus.
  - title: Pabandykite žemėlapyje
    kind: do
    text: Paprašykite žemėlapio parodyti, kur esate.
    open: {url: https://www.google.com/maps, name: Google Žemėlapiai}
    there: Spustelėkite taikinio ženklą apačioje dešinėje (1), tada **Leisti šį kartą** (2).
    image:
      src: media/shared/sitelocation/maps.svg
      alt: 'Kompiuteryje – žemėlapis ir nedidelis langas su trimis mygtukais. 1 – apačioje dešinėje apibrėžtas taikinio ženklas. 2 – apibrėžtas vidurinis mygtukas.'
      marked: [Leisti šį kartą]
    tip: Langas neatsirado? Šiai svetainei jau atsakėte anksčiau. Kaip tai pakeisti, rodo kitas žingsnis.
  - title: Persigalvojote?
    kind: do
    away: browser
    text: Spustelėkite ženklą adreso eilutės kairėje (1). Atsidariusiame nedideliame lange išjunkite jungiklį **Vietovė** (2).
    image:
      src: media/shared/sitelocation/change.svg
      alt: 'Kompiuteryje – žemėlapis ir nedidelis langas po adreso eilute. 1 – apibrėžtas ženklas adreso eilutės kairėje. 2 – apibrėžtas jungiklis eilutėje su vietos ženklu.'
      marked: [Vietovė]
    tip: Kurioms svetainėms jau leidote? Meniu su trimis taškais pasirinkite **Nustatymai**, tada **Privatumas ir sauga**, **Svetainės nustatymai** ir **Vietovė**.
---
Panašiai svetainės klausia, ar galima siųsti pranešimus. Juos irgi galite [sustabdyti](lesson:88-site-notifications). Telefone tą patį lemia [programėlių leidimai](lesson:156-app-permissions).
