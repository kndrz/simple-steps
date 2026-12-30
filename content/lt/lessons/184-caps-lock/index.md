---
# Kompiuterio pamoka: raidės rašosi didžiosios (Caps Lock), o skaičių bloko klavišai nerašo skaičių (Num Lock).
# Ne mokinio tekstas.
# Kodėl ši pamoka: netyčia paspaustas Caps Lock visas raides paverčia didžiosiomis, o slaptažodis tada „neteisingas“.
# Vienas paspaudimas tai ištaiso; prisijungti nereikia. 23 pamoka (rašyti tekstą) ir 112 (kompiuterio slaptažodis) –
# greta.
# Šaltiniai (skaityta 2026-12-26):
# - „Chromebook“: „Įjungti arba išjungti didžiąsias raides: paspauskite paieškos klavišą + Alt. Arba paspauskite
#   Paleidimo priemonę + Alt“ (Google, „Chromebook“ spartieji klavišai,
#   https://support.google.com/chromebook/answer/183101?hl=lt). Atskiro Caps Lock klavišo „Chromebook“ neturi: jo
#   vietoje, kairėje virš Shift, – paieškos (paleidimo priemonės) klavišas su didinamuoju stiklu arba apskritimu.
# - „Windows“ ir „Mac“: Caps Lock – klavišas kairėje, virš Shift; daugelyje klaviatūrų ant jo užsidega lemputė, kai
#   didžiosios įjungtos („Mac“ klaviatūrose – žalia).
# - Num Lock: skaičių bloko viršuje kairėje; išjungtas – bloko klavišai valdo žymeklį, o ne rašo skaičius. „Mac“ ir
#   „Chromebook“ klaviatūrose jo paprastai nėra, todėl šis žingsnis – tik „Windows“.
# Paveikslėliai – piešiniai be žodžių (media/shared/keyboard/caps-lock.svg, caps-lock-chromebook.svg, num-lock.svg).
id: 184-caps-lock
status: published
order: 453
group: device
reviewed: 2026-12-27
unverified: "Klavišų lempučių ir „Chromebook“ paieškos klavišo ženklo tikroje klaviatūroje niekas nematė"
title: Visos raidės didžiosios? Išjunkite Caps Lock
summary: Visos raidės staiga DIDŽIOSIOS, o slaptažodis netinka? Greičiausiai netyčia paspaudėte Caps Lock. Tai ištaisysite vienu paspaudimu.
minutes: 2
recipe: how-to
level: start
teaches: [caps-lock]
skills: {caps-lock: Išjungti didžiąsias raides (Caps Lock)}
uses: [type-text]
platforms: [windows, mac, chromebook]
short:
  - Visos raidės didžiosios? Vieną kartą paspauskite Caps Lock – klavišą kairėje, virš Shift.
  - Ant to klavišo šviečia lemputė? Didžiosios įjungtos.
  - „Chromebook“ tokio klavišo neturi – laikydami nuspaustą Alt, paspauskite paieškos klavišą.
  - Slaptažodis netinka? Pirmiausia patikrinkite Caps Lock.
  - Skaičių blokas dešinėje nerašo skaičių? Paspauskite Num Lock.
steps:
  - title: Kodėl viskas rašoma didžiosiomis?
    kind: read
    text: Rašote laišką, o visos raidės – DIDŽIOSIOS. Kas greičiausiai nutiko?
    compare:
      - text: Netyčia įjungtas Caps Lock
        why: Tinka. Šis klavišas įjungia didžiąsias raides, kol jo nepaspausite dar kartą.
        good: true
      - text: Sugedo klaviatūra
        why: Taip būna retai. Pirmiausia vieną kartą paspauskite Caps Lock.
        good: false
      - text: Kompiuteris užkrėstas virusu
        why: Ne. Tai tik vienas klavišas, paspaustas netyčia.
        good: false
  - title: Įjunkite ir išjunkite Caps Lock
    kind: do
    only: [windows, mac]
    away: none
    field: Parašykite čia
    text: Paspauskite Caps Lock (1) ir parašykite vardą – raidės bus didžiosios. Paspauskite dar kartą ir parašykite vėl.
    image:
      src: media/shared/keyboard/caps-lock.svg
      alt: 'Kairė klaviatūros dalis. 1 – apibrėžtas platus klavišas virš Shift, su rodykle aukštyn ir lemputės tašku.'
    tip: Caps Lock – kairėje, virš Shift. Ant jo šviečia lemputė („Mac“ – žalia)? Didžiosios įjungtos. Reikia tik vienos didžiosios? Laikydami nuspaustą Shift, paspauskite raidę.
  - title: Įjunkite ir išjunkite didžiąsias raides
    kind: do
    only: [chromebook]
    away: none
    field: Parašykite čia
    text: Laikydami nuspaustą Alt (1), paspauskite paieškos klavišą (2) ir parašykite vardą – raidės bus didžiosios. Paspauskite abu dar kartą ir parašykite vėl.
    image:
      src: media/shared/keyboard/caps-lock-chromebook.svg
      alt: 'Kairė klaviatūros dalis. 1 – apatinėje eilėje apibrėžtas antras klavišas. 2 – virš Shift apibrėžtas klavišas su didinamuoju stiklu.'
    tip: Paieškos klavišas – kairėje, virš Shift. Ant jo gali būti nupieštas ne didinamasis stiklas, o apskritimas – tai tas pats klavišas.
  - title: Skaičių blokas nerašo?
    kind: do
    only: [windows]
    away: none
    field: Parašykite čia
    text: Paspauskite Num Lock (1) – klavišą skaičių bloko viršuje kairėje. Tada parašykite 123.
    image:
      src: media/shared/keyboard/num-lock.svg
      alt: 'Skaičių blokas. 1 – viršuje kairėje apibrėžtas klavišas su spynos ženklu ir skaitmeniu 1; virš bloko – lemputės taškas.'
    tip: Nešiojamajame kompiuteryje šio bloko dažnai nėra – tada skaičius rašykite viršutinės eilės klavišais.
---
Slaptažodis vis tiek netinka? Gal įjungta kita klaviatūros kalba – tada klavišai vietoj skaičių rašo raides. Kaip ją perjungti, rodo pamoka [„Rašykite raidėmis ą, č, š kompiuteryje“](lesson:181-own-letters-computer).
