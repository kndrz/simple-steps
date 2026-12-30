---
# Įrenginio pamoka: kompiuterio laikrodis rodo ne tą laiką – įjungti automatinį laiką („Windows“, „Mac“). Telefonams –
#   431 pamoka (kita gija), todėl čia tik kompiuteriai. Ne mokinio tekstas.
# Kodėl ši pamoka: nuo netikslaus laikrodžio priminimai iššoka ne laiku, o naršyklė neatidaro svetainių („Laikrodis
#   atsilieka“). Vienas jungiklis leidžia kompiuteriui laiką pasiimti iš interneto. Kaimynės: 431 (telefonas), 432
#   (įspėjimas apie nesaugų ryšį), 125 (paleisti kompiuterį iš naujo), 337 (laiškas, išsiųstas vėliau).
# Faktai (skaityta 2026-12-28):
# - „Chrome“ pagalba 95669 (lietuviškai): klaidos „Laikrodis atsilieka“, „Laikrodis skuba“, NET::ERR_CERT_DATE_INVALID
#   rodomos, kai kompiuterio data ir laikas netikslūs; reikia patikrinti laikrodžio nustatymus (tik pasitikrinimo
#   klausimas).
# - „Microsoft“ pagalba „Laiko, datos ir laiko juostos parametrų nustatymas sistemoje „Windows““ (lietuviškai,
#   https://support.microsoft.com/lt-lt/windows/how-to-set-your-time-and-time-zone-dfaa7122-479f-5b98-2a7b-fa0b6e01b261):
#   „Parametrai“ › „Laikas ir kalba“ › „Data ir laikas“; jungikliai „Nustatyti laiką automatiškai“, „Nustatyti laiko
#   juostą automatiškai“. Puslapyje rašoma „Laikas & kalba“; ekrane – „Laikas ir kalba“ (181 pamoka).
# - „Apple“ „Mac“ naudotojo vadovas mchlp2996 (angliškai): „System Settings“ › „General“ › „Date & Time“ › „Set time
#   and date automatically“; „Set time zone automatically using your current location“.
# Paveikslėliai – piešiniai be žodžių (media/shared/clocktime/).
id: 438-computer-time
status: published
order: 707
group: device
reviewed: 2026-12-28
title: Kompiuteris rodo neteisingą laiką? Įjunkite automatinį laiką
summary: Priminimai iššoka ne laiku, o kai kurios svetainės neatsidaro? Įjunkite automatinį laiką – kompiuteris jį pasiims iš interneto ir visada rodys tikslų.
minutes: 2
recipe: how-to
level: everyday
teaches: [computer-time]
uses: [mouse-touchpad]
skills: {computer-time: Nustatyti tikslų laiką kompiuteryje}
platforms: [windows, mac]
short:
  - Įjunkite automatinį laiką – kompiuteris jį pasiims iš interneto ir visada rodys tikslų.
  - „Windows“ kompiuteryje atidarykite nustatymus „Parametrai“ › „Laikas ir kalba“ › „Data ir laikas“. Įjunkite jungiklį „Nustatyti laiką automatiškai“.
  - „Mac“ kompiuteryje atidarykite nustatymus „System Settings“ › „General“ › „Date & Time“. Įjunkite jungiklį „Set time and date automatically“.
  - Laikas skiriasi lygiai valanda ar keliomis? Ten pat įjunkite ir automatinę laiko juostą.
steps:
  - title: Pažiūrėkite į laikrodį
    kind: do
    only: [windows]
    text: Pažiūrėkite į laikrodį ekrano apačioje dešinėje (1) ir palyginkite jį su telefono laiku. Skiriasi? Įjunkite automatinį laiką – kompiuteris jį pasiims iš interneto.
    image:
      src: media/shared/clocktime/seen-windows.svg
      alt: 'Nešiojamasis kompiuteris su „Windows“ darbalaukiu. 1 – užduočių juostos dešiniajame gale apibrėžtas laikrodis, jis rodo 10:41.'
    tip: Netikslus laikrodis – ne smulkmena. Priminimai iššoka ne laiku, o kai kurios svetainės visai neatsidaro.
  - title: Pažiūrėkite į laikrodį
    kind: do
    only: [mac]
    text: Pažiūrėkite į laikrodį ekrano viršuje dešinėje (1) ir palyginkite jį su telefono laiku. Skiriasi? Įjunkite automatinį laiką – kompiuteris jį pasiims iš interneto.
    image:
      src: media/shared/clocktime/seen-mac.svg
      alt: 'Nešiojamasis „Mac“ kompiuteris. 1 – viršutinės meniu juostos dešiniajame gale apibrėžtas laikrodis, jis rodo 10:41.'
    tip: Netikslus laikrodis – ne smulkmena. Priminimai iššoka ne laiku, o kai kurios svetainės visai neatsidaro.
  - title: Įjunkite automatinį laiką
    kind: do
    away: true
    only: [windows]
    text: Atidarykite nustatymus „Parametrai“ ir kairėje spustelėkite **Laikas ir kalba** (1), tada „Data ir laikas“. Įjunkite jungiklį **Nustatyti laiką automatiškai** (2).
    image:
      src: media/shared/clocktime/windows.svg
      alt: 'Parametrų langas. 1 – kairiajame sąraše apibrėžta eilutė su laikrodžio ženklu. 2 – dešinėje, po didele laiko eilute, apibrėžta eilutė su išjungtu jungikliu.'
      marked: [Laikas ir kalba, Nustatyti laiką automatiškai]
    tip: Laikas skiriasi lygiai valanda ar keliomis? Ten pat įjunkite ir jungiklį „Nustatyti laiko juostą automatiškai“.
  - title: Įjunkite automatinį laiką
    kind: do
    away: true
    only: [mac]
    text: Atidarykite nustatymus („System Settings“) ir kairėje spustelėkite **General** (1), tada „Date & Time“. Įjunkite jungiklį **Set time and date automatically** (2).
    image:
      src: media/shared/clocktime/mac.svg
      alt: 'Nustatymų langas. 1 – kairiajame sąraše apibrėžta pažymėta mėlyna eilutė. 2 – dešinėje apibrėžta viršutinė eilutė su išjungtu jungikliu.'
      marked: [General, Set time and date automatically]
    tip: Laikas skiriasi lygiai valanda ar keliomis? Ten pat įjunkite ir jungiklį „Set time zone automatically using your current location“.
  - title: Laikas skiriasi lygiai valanda?
    kind: read
    text: |
      Automatinis laikas įjungtas, bet laikrodis vis tiek rodo lygiai valanda daugiau ar mažiau. Ką darote?
    compare:
      - text: Persuku laikrodį ranka
        why: Veiks neilgai – laikas vėl skirsis. Kalta ne valanda, o laiko juosta.
        good: false
      - text: Įjungiu automatinę laiko juostą
        why: Tinka. Kompiuteris pats parinks laiko juostą pagal tai, kur esate.
        good: true
---
Laikas vis tiek netikslus? Patikrinkite, ar kompiuteris prisijungęs prie interneto, ir [paleiskite jį iš naujo](lesson:125-restart-computer). Neteisingą laiką rodo telefonas? [Įjunkite automatinį laiką ir jame](lesson:431-auto-time).
Laikas teisingas? Dabar galite [parašyti laišką, kurį „Gmail“ išsiųs vėliau](lesson:337-schedule-email).
