---
# Pamoka: „Word“ dokumentas iš laiško atsidaro su geltona juosta ir neleidžia rašyti – pažįstamo siuntėjo laukiamam
#   failui spustelėti „Įgalinti redagavimą“, nepažįstamo – tik skaityti; raudonos juostos atveju failą uždaryti.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: failus iš laiškų ir interneto „Word“ atidaro apsaugotame rodinyje, ir žmonės mano, kad dokumentas
#   sugedęs ar užrakintas. Kartu tai apsauga nuo virusų faile, todėl mygtuką verta spausti ne visada. Šalia – 243
#   (atidaryti prisegtą failą).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ „Kas yra apsaugotasis rodinys?“ (https://support.microsoft.com/lt-LT/Office/collab-files/what-is-protected-view):
#   failai iš interneto ir kitų galimai nesaugių vietų atidaromi tik skaityti; geltonoje pranešimų juostoje –
#   „Būkite atsargūs – failuose iš interneto gali būti virusų. Jei nereikia redaguoti, saugiau likti apsaugotame
#   rodinyje.“; „Pranešimų juostoje pasirinkite Įgalinti redagavimą.“ Raudona juosta – faile rasta problema,
#   redaguoti gali būti pavojinga; ten siūloma „Vis tiek redaguoti“.
# - „Microsoft“ „Redagavimo įgalinimas „Word“ dokumente“ (https://support.microsoft.com/lt-LT/Word/enable-editing-in-your-document):
#   „Failas“ > „Informacija“, kai dokumentas atidarytas tik skaityti.
# - „Microsoft“ „Macros from the internet are blocked by default in Office“ (https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked):
#   makrokomandos faile iš interneto – dažnas virusų kelias, todėl patarimas jų neįgalinti.
# - „Word“ antraštės juostoje rodomo užrašo lietuviškai niekas nematė, todėl pamoka jo necituoja.
# Paveikslėliai: nauji bežodžiai media/shared/protview/bar.svg, enable.svg, red.svg.
id: 477-protected-view
status: published
unverified: "lietuviškos „Word“ juostos niekas nematė – žodžiai iš „Microsoft“ pagalbos puslapio"
order: 746
group: internet
reviewed: 2026-12-28
title: Dokumente iš laiško negalite rašyti? Pažįstamo siuntėjo faile įgalinkite redagavimą
summary: Programa „Word“ dokumentą iš laiško atidaro tik skaityti, o viršuje – geltona juosta? Taip programa saugo kompiuterį nuo virusų. Siuntėją pažįstate ir failo laukėte – spustelėkite „Įgalinti redagavimą“. Nepažįstamo siuntėjo failą tik perskaitykite.
minutes: 2
recipe: how-to
level: everyday
teaches: [protected-view]
skills: {protected-view: 'Redaguoti „Word“ dokumentą, gautą laišku'}
uses: [open-attachment]
platforms: [windows]
short:
  - Programa „Word“ failus iš laiškų ir interneto atidaro tik skaityti – taip saugo nuo virusų.
  - Siuntėją pažįstate ir dokumento laukėte? Geltonoje juostoje spustelėkite **Įgalinti redagavimą**.
  - Laiškas netikėtas? Dokumentą tik perskaitykite, o abejodami paskambinkite siuntėjui.
  - Juosta raudona? Failą uždarykite ir paprašykite atsiųsti dar kartą.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Programa „Word“ dokumentą iš laiško ar interneto atidaro apsaugotame rodinyje. Viršuje – geltona juosta (1), o rašyti negalite. Taip programa saugo kompiuterį nuo virusų, kurie gali slėptis faile.
    image:
      src: media/shared/protview/bar.svg
      alt: '„Word“ langas. Po mygtukų eilute – geltona juosta su skydo ženklu, teksto eilutėmis ir baltu mygtuku dešinėje. 1 – apibrėžta geltona juosta.'
  - title: Ką darote?
    kind: read
    text: |
      Nepažįstama įmonė atsiuntė laišką „Sąskaita apmokėti“ su prisegtu dokumentu. Jis atsidarė su geltona juosta. Ką darote?
    compare:
      - text: Spustelėju „Įgalinti redagavimą“, kad pamatyčiau viską
        why: Ne. Viską matote ir dabar, o įgalinus redagavimą, faile pasislėpęs virusas gali pasileisti.
        good: false
      - text: Tik perskaitau, o jei abejoju, skambinu į įmonę
        why: Tinka. Skaityti saugu, o įmonės numerį susiraskite patys, ne laiške.
        good: true
  - title: Įgalinkite redagavimą
    kind: do
    away: true
    text: Siuntėją pažįstate ir šio dokumento laukėte? Geltonoje juostoje spustelėkite **Įgalinti redagavimą** (1). Juosta dings, ir galėsite rašyti.
    image:
      src: media/shared/protview/enable.svg
      alt: 'Tas pats „Word“ langas. 1 – geltonos juostos dešinėje apibrėžtas baltas mygtukas.'
      marked: [Įgalinti redagavimą]
    tip: Paskui juostoje siūloma įgalinti makrokomandas ar turinį? Nespustelėkite – laiškui ar sąskaitai to nereikia.
  - title: Juosta raudona?
    kind: do
    away: true
    text: Raudona juosta reiškia, kad „Word“ rado faile problemą. Mygtuko „Vis tiek redaguoti“ nespustelėkite – uždarykite failą (1) ir paprašykite siuntėjo atsiųsti jį dar kartą.
    image:
      src: media/shared/protview/red.svg
      alt: '„Word“ langas su raudona juosta, kurioje – apskritimas su kryželiu ir teksto eilutės. 1 – lango viršuje dešinėje apibrėžtas uždarymo kryželis.'
---
Kaip atidaryti laiške atsiųstą failą, rodo pamoka [„Atidarykite el. laiške atsiųstą failą“](lesson:243-open-attachment).
