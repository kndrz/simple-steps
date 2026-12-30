---
# Įrenginio pamoka: „YouTube“ vaizdo įrašą iš telefono perduoti į televizorių. Ne mokinio tekstas.
# Kodėl ši pamoka: koncertą, receptą ar rungtynes norisi žiūrėti dideliame ekrane; žmonės ieško laido arba rodo visą
#   telefono ekraną, o tada visi mato jų žinutes. Perduodant televizorius vaizdo įrašą paleidžia pats, telefonas lieka laisvas.
# Faktai (skaityta 2026-12-28):
# - „YouTube“ pagalba lietuviškai (https://support.google.com/youtube/answer/7640706?hl=lt, „Android“ ir „iOS“ skirtukai):
#   telefonas ir televizorius tame pačiame „Wi-Fi“ tinkle; televizoriuje atidaryti „YouTube“; telefone atidaryti vaizdo
#   įrašą ir leistuvėje paspausti „Perduoti“; pasirinkti televizorių ar srautinį įrenginį; „Android 17“ ir naujesnėms
#   versijoms reikia leidimo „Įrenginiai netoliese“, „iOS 14“ ir naujesnėms – „Vietinis tinklas“ (programėlė gali
#   paprašyti pati); sustabdyti: „Perduoti“, tada „Šis įrenginys“ („Android“) arba „Šis telefonas“ („iPhone“).
# - „Chromecast“ pagalba (https://support.google.com/chromecast/answer/2995235?hl=en, lietuviško teksto nėra): tas pats
#   „Wi-Fi“; kol rodomas vaizdo įrašas, telefonu galima daryti kitus darbus; telefonu valdoma pauzė ir slinkimas.
# - Ekrano dubliavimas rodo visą telefono ekraną (212 pamoka, „Samsung“ „Smart View“), todėl skaitymo žingsnis lygina.
# Programėlės lietuviškų žodžių tikrame telefone niekas nematė (unverified).
# Paveikslėliai: 212 pamokos tv/cast-wifi.svg (su jos alt) ir nauji piešiniai be žodžių media/shared/castvideo/
#   (perdavimo ženklas leistuvėje; televizorių sąrašas ir televizorius; ženklas perduodant ir telefono eilutė sąraše).
# Šalia: 212 (nuotraukos televizoriuje), 242 (kompiuteris televizoriuje), 136 (subtitrai), 37 („Wi-Fi“).
id: 370-youtube-tv
status: published
unverified: "Programėlės „YouTube“ mygtukų („Perduoti“, „Šis įrenginys“, „Šis telefonas“) lietuviškai tikrame telefone niekas nematė – žodžiai iš „YouTube“ pagalbos puslapio"
order: 639
group: device
reviewed: 2026-12-28
title: Telefone radote vaizdo įrašą? Paleiskite jį televizoriuje
summary: Koncertą, receptą ar rungtynes „YouTube“ programėlėje perduokite į televizorių. Telefonas taps pulteliu.
minutes: 3
recipe: how-to
level: everyday
teaches: [cast-video]
uses: [connect-wifi]
skills: {cast-video: Perduoti „YouTube“ vaizdo įrašą į televizorių}
platforms: [android, iphone]
short:
  - Telefonas ir televizorius turi būti tame pačiame „Wi-Fi“ tinkle. Televizoriuje atidarykite „YouTube“.
  - Telefone, programėlėje „YouTube“, atidarykite vaizdo įrašą ir jo viršuje paspauskite perdavimo ženklą.
  - Sąraše pasirinkite savo televizorių – vaizdo įrašas prasidės jame.
  - Baigę paspauskite perdavimo ženklą, tada **Šis įrenginys** („iPhone“ telefone – **Šis telefonas**).
steps:
  - title: Kuris būdas patogesnis?
    kind: read
    text: Vaizdo įrašą televizoriuje galima parodyti dviem būdais. Kuris patogesnis?
    compare:
      - text: Perduoti vaizdo įrašą „YouTube“ programėlėje
        why: Patogiau. Televizorius rodo tik vaizdo įrašą, o telefonu tuo metu galite naudotis kaip įprasta.
        good: true
      - text: Rodyti televizoriuje visą telefono ekraną
        why: Visi matys ir jūsų žinutes. Užgesus telefono ekranui, vaizdas gali dingti.
        good: false
  - title: Prijunkite telefoną prie to paties „Wi-Fi“
    kind: do
    away: true
    text: Įjunkite televizorių ir atidarykite jame „YouTube“. Telefoną prijunkite prie to paties „Wi-Fi“ kaip ir televizorių. Tinklo pavadinimą rasite televizoriaus nustatymuose (1), o telefone pasirinkite tą patį tinklą (2).
    image:
      src: media/shared/tv/cast-wifi.svg
      alt: 'Televizorius ir telefonas. 1 – televizoriaus nustatymuose apibrėžta „Wi-Fi“ eilutė su namo ženklu. 2 – telefono tinklų sąraše apibrėžta eilutė su tokiu pat namo ženklu.'
    tip: Televizoriuje „YouTube“ nėra? Tada reikės priedėlio, pavyzdžiui, „Chromecast“.
  - title: Paspauskite perdavimo ženklą
    kind: do
    away: true
    text: Telefone atidarykite programėlę „YouTube“ ir norimą vaizdo įrašą. Vaizdo įrašo viršuje paspauskite perdavimo ženklą (1).
    image:
      src: media/shared/castvideo/button.svg
      alt: 'Telefonas su atidarytu vaizdo įrašu – kalnais ir ežeru. 1 – vaizdo įrašo viršuje, šalia krumpliaračio, apibrėžtas ekrano ir bangelių ženklas.'
      marked: [perdavimo ženklą]
    tip: Ženklo nematyti? Vieną kartą paspauskite vaizdo įrašą – mygtukai pasirodys.
  - title: Pasirinkite savo televizorių
    kind: do
    away: true
    text: Sąraše paspauskite savo televizoriaus pavadinimą (1). Vaizdo įrašas prasidės televizoriuje (2), o telefonas taps pulteliu.
    image:
      src: media/shared/castvideo/choose.svg
      alt: '1 – telefono apačioje atsiradusiame sąraše apibrėžta pirmoji eilutė su televizoriaus ženklu. 2 – dešinėje apibrėžtas televizorius, jame rodomi tie patys kalnai.'
    tip: Telefonas klausia, ar leisti rasti įrenginius? Paspauskite „Leisti“. Televizoriaus sąraše nėra? Patikrinkite, ar jis įjungtas ir prijungtas prie to paties „Wi-Fi“.
  - title: Sustabdykite perdavimą
    kind: do
    only: [android]
    away: true
    text: Baigėte? Paspauskite perdavimo ženklą (1), tada **Šis įrenginys** (2). Vaizdo įrašas grįš į telefoną.
    image:
      src: media/shared/castvideo/stop-android.svg
      alt: 'Du „Android“ telefonai. 1 – kairiajame, vaizdo įrašo viršuje, apibrėžtas mėlynas ekrano ir bangelių ženklas. 2 – dešiniajame, sąraše apačioje, apibrėžta eilutė su telefono ženklu.'
      marked: [perdavimo ženklą, Šis įrenginys]
  - title: Sustabdykite perdavimą
    kind: do
    only: [iphone]
    away: true
    text: Baigėte? Paspauskite perdavimo ženklą (1), tada **Šis telefonas** (2). Vaizdo įrašas grįš į telefoną.
    image:
      src: media/shared/castvideo/stop-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – kairiajame, vaizdo įrašo viršuje, apibrėžtas mėlynas ekrano ir bangelių ženklas. 2 – dešiniajame, sąraše apačioje, apibrėžta eilutė su telefono ženklu.'
      marked: [perdavimo ženklą, Šis telefonas]
---
Nuotraukas televizoriuje parodyti moko pamoka [„Telefono nuotraukos televizoriuje“](lesson:212-photos-on-tv). Kalba vaizdo įraše neaiški? Subtitrus įjungti moko pamoka [„Įjunkite subtitrus vaizdo įraše“](lesson:136-video-subtitles).
