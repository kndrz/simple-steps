---
# Įrenginio pamoka: laikmatis programėlėje „Laikrodis“. Ne mokinio tekstas. 45 pamoka (žadintuvas) – kaimynė.
# Kodėl ši pamoka: virtuvė, vaistai, automobilio stovėjimas – „primink po 10 minučių“ be jokios programėlės ar
# prisijungimo.
# Faktai (2026-12-26):
# - „Android“ („Google“ „Laikrodis“): apačioje skirtukas „Laikmatis“ su smėlio laikrodžiu; laikas renkamas
#   skaičiais, jie pildosi iš dešinės (10 minučių – 1, 0, 0, 0; „10“ būtų 10 sekundžių); paleidžiama didelis mygtukas
#   apačioje (https://www.howtogeek.com/244996/; 2026 m. rugsėjo „Laikrodžio“ 9.1 dizainas: apačioje „Start“ mygtukas,
#   greiti 1, 5, 10, 15 minučių mygtukai, https://9to5google.com/2026/09/03/google-clock-timers-redesign/).
#   Suskambus – „Sustabdyti“ (tas pats žodis kaip žadintuvo, support.google.com/android/answer/2840926?hl=lt).
# - „iPhone“: „Laikrodis“ › „Laikmačiai“ (paskutinis skirtukas apačioje), sukami valandų, minučių ir sekundžių
#   ratukai, žalias apvalus mygtukas dešinėje (support.apple.com/lt-lt/guide/iphone/iph8241d6b2a/26/ios/26 – puslapio
#   žingsnių nepavyko perskaityti, todėl mygtukų žodžių tekste nevartojame).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/timer-*.svg).
id: 95-kitchen-timer
status: published
order: 330
group: device
reviewed: 2026-12-26
unverified: "„iPhone“ laikmačio ir skambančio laikmačio mygtukų žodžių lietuviškai niekas nematė tikrame telefone"
title: Nustatykite laikmatį telefone
summary: Pyragas orkaitėje, vaistai po valandos ar automobilis stovėjimo zonoje? Telefonas suskambės, kai baigsis laikas.
minutes: 2
recipe: how-to
level: everyday
teaches: [kitchen-timer]
uses: [set-alarm]
skills: {kitchen-timer: Nustatyti laikmatį telefone}
platforms: [android, iphone]
short:
  - Atidarykite programėlę **Laikrodis** ir paspauskite laikmačio skirtuką.
  - „Android“ telefone surinkite laiką skaičiais arba pasukite minutes. Paspauskite mygtuką apačioje.
  - „iPhone“ telefone pasukite minutes ir paspauskite žalią mygtuką.
  - Kai laikas baigsis, telefonas suskambės. Paspauskite **Sustabdyti**.
steps:
  - title: Kam to reikia
    kind: read
    text: Žadintuvas skamba tam tikrą valandą, o laikmatis – po tiek laiko, kiek nustatysite. Tinka pyragui, vaistams ar stovėjimo laikui.
    example:
      call:
        - them: Pyragą kepkite 40 minučių.
        - me: Nustatysiu laikmatį 40 minučių ir nereikės žiūrėti į laikrodį.
  - title: Nustatykite laikmatį
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę „Laikrodis“. Apačioje paspauskite smėlio laikrodžio ženklą (1). Skaičiais surinkite laiką (2): 10 minučių – 1, 0, 0, 0. Paspauskite mygtuką apačioje (3).

      „Samsung“ telefone paspauskite skirtuką „Laikmatis“, pirštu pasukite minutes ir paspauskite „Pradėti“.
    image:
      src: media/shared/basics/timer-android.svg
      alt: 'Du „Android“ telefonai. 1 – apačioje apibrėžtas smėlio laikrodžio ženklas. 2 – kitame ekrane apibrėžtas laikas 10:00 virš skaičių klaviatūros. 3 – apačioje apibrėžtas mėlynas mygtukas su trikampiu.'
    tip: Surinkote tik 1 ir 0? Tai 10 sekundžių. Skaičiai pildosi iš dešinės, todėl minutėms reikia dar dviejų nulių.
  - title: Nustatykite laikmatį
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę „Laikrodis“. Apačioje paspauskite paskutinį skirtuką dešinėje (1). Pirštu pasukite minutes (2). Paspauskite žalią mygtuką (3).
    image:
      src: media/shared/basics/timer-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apačioje apibrėžtas paskutinis skirtukas dešinėje. 2 – apibrėžti trys ratukai, viduryje pasirinkta 10. 3 – apibrėžtas žalias apvalus mygtukas.'
    tip: Programėlės nerandate? Pradžios ekrane perbraukite per vidurį žemyn ir parašykite „Laikrodis“.
  - title: Kai laikas baigsis
    kind: do
    away: true
    text: Telefonas suskambės, net jei ekranas užrakintas. Paspauskite **Sustabdyti** (1).
    image:
      src: media/shared/basics/timer-ring.svg
      alt: 'Telefonas su tamsiu ekranu: smėlio laikrodis ir 0:00. 1 – apačioje apibrėžtas platus mygtukas.'
      marked: [Sustabdyti]
    tip: Reikia dar kelių minučių? Nustatykite laikmatį iš naujo.
---
Laikmačiui interneto nereikia. Paprastai jis suskamba, net jei skambučių garsas išjungtas, bet pirmą kartą vis tiek patikrinkite.
