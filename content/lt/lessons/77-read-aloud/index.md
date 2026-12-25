---
# Įrenginio pamoka: telefonas garsiai perskaito ekrano tekstą. Ne mokinio tekstas.
# Kodėl ši pamoka: ilgas laiškas, pavargusios akys ar smulkus tekstas – klausytis lengviau nei skaityti.
# Faktai (2026-12-25):
# - „Android“: Settings › Accessibility › Select to Speak › įjungti „Select to Speak shortcut“; paleisti – dviejų pirštų
#   braukimas aukštyn arba prieinamumo mygtukas; paspausti tekstą ar „Play“; grotuve – pauzė ir greitis
#   (https://support.google.com/accessibility/android/answer/7349565). Google kalbos sintezė lietuvių kalbą turi
#   („Speech Recognition & Synthesis“, kalbų sąraše „Lithuanian (Lithuania)“).
# - „iPhone“: Settings › Accessibility › Spoken Content › Speak Screen; paleisti – dviem pirštais braukti žemyn nuo ekrano
#   viršaus; valdikliai – pauzė ir greitis (https://support.apple.com/guide/iphone/iph96b214f0). Ar „iPhone“ turi
#   lietuvišką balsą, nepatikrinta – todėl patarimas ir unverified:.
# Lietuviškų nustatymų žodžių tikrame telefone niekas nematė, todėl žingsniai moko ieškoti nustatymuose.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/speak-*.svg, settings-search.svg).
id: 77-read-aloud
status: published
order: 305
group: device
reviewed: 2026-12-25
unverified: "Lietuviškų nustatymų žodžių ir to, ar „iPhone“ turi lietuvišką balsą, tikrame telefone niekas nepatikrino"
title: Tegul telefonas perskaito tekstą garsiai
summary: Ilgas laiškas ar pavargo akys? Telefonas perskaitys tekstą balsu – jūs tik klausykitės.
minutes: 4
recipe: how-to
level: everyday
teaches: [read-aloud]
skills: {read-aloud: Įjungti garsinį ekrano skaitymą}
platforms: [android, iphone]
short:
  - Nustatymuose įjunkite garsinį skaitymą („Android“ – „Select to Speak“, „iPhone“ – „Speak Screen“).
  - „Android“ telefone paspauskite mėlyną žmogaus mygtuką ir paspauskite tekstą.
  - „iPhone“ telefone dviem pirštais nubraukite žemyn nuo ekrano viršaus.
  - Per greitai ar per lėtai? Grotuve pakeiskite greitį.
steps:
  - title: Įjunkite garsinį skaitymą
    kind: do
    only: [android]
    away: true
    text: Atverkite nustatymus. Viršuje paspauskite didinamąjį stiklą (1), parašykite „Select to Speak“ ir atverkite pirmąją eilutę (2). Įjunkite jungiklį.
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – parašius žodžius, apibrėžta pirmoji rasta eilutė.'
    tip: Telefonas klausia, ar leisti? Leiskite – kitaip jis negalės skaityti ekrano. Nerado? Ieškokite „Pasirinkite ir klausykite“.
  - title: Įjunkite garsinį skaitymą
    kind: do
    only: [iphone]
    away: true
    text: Atverkite nustatymus. Viršuje paspauskite paieškos laukelį (1) ir parašykite „Speak Screen“. Atverkite rastą eilutę ir įjunkite jungiklį (2).
    image:
      src: media/shared/basics/speak-on-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis. 2 – kitame puslapyje apibrėžtas žalias įjungtas jungiklis.'
    tip: Paieška nieko nerado? Ieškokite eilutės „Ekrano įgarsinimas“ ar „Sakytinis turinys“ skiltyje „Prieinamumas“.
  - title: Paklausykite teksto
    kind: do
    only: [android]
    away: true
    text: Atverkite laišką ar naujieną. Apačioje dešinėje paspauskite mėlyną mygtuką su žmogumi (1). Paspauskite eilutę, nuo kurios skaityti, arba trikampį (2).
    image:
      src: media/shared/basics/speak-use-android.svg
      alt: 'Du „Android“ telefonai su tekstu. 1 – apačioje dešinėje apibrėžtas mėlynas apvalus mygtukas su žmogumi. 2 – juodame grotuve apibrėžtas baltas trikampis.'
    tip: Mygtuko nėra? Dviem pirštais nubraukite aukštyn nuo ekrano apačios.
  - title: Paklausykite teksto
    kind: do
    only: [iphone]
    away: true
    text: Atverkite laišką ar naujieną. Dviem pirštais nubraukite žemyn nuo pat ekrano viršaus (1). Telefonas ims skaityti. Sustabdyti – mažame grotuve pauzė (2).
    image:
      src: media/shared/basics/speak-use-iphone.svg
      alt: 'Du „iPhone“ telefonai su tekstu. 1 – du pirštai braukia žemyn nuo ekrano viršaus. 2 – mažame tamsiame grotuve apibrėžtas pauzės ženklas.'
    tip: Skaito keistu akcentu? Lietuviško balso gali nebūti. Toje pačioje nustatymų vietoje, eilutėje „Balsai“, pažiūrėkite, ar yra lietuvių.
  - title: Pasirinkite greitį
    kind: do
    away: true
    text: Per greitai ar per lėtai? Grotuve patraukite slankiklį (1) į kairę – lėčiau, į dešinę – greičiau.
    image:
      src: media/shared/basics/speak-speed.svg
      alt: Telefonas su tekstu, apačioje tamsus grotuvas. 1 – apibrėžtas baltas slankiklio rutuliukas tarp lėto ir greito ženklų.
    tip: Slankiklio nematote? Grotuve paspauskite greičio ženklą ar „1x“.
---
Telefonas skaito tik tai, kas jūsų ekrane. Niekur nieko nesiunčia.
