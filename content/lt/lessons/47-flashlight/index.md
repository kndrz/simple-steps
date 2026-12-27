---
# Pirmųjų žingsnių pamoka: telefono žibintuvėlis iš greitųjų nustatymų. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“: „To find your first few settings, swipe down from the top of your screen. To find all your Quick
#   Settings, swipe down again“ (https://support.google.com/android/answer/9083864). Žibintuvėlio mygtuko pavadinimas
#   šaltinyje neperskaitytas, todėl pamoka sako „žibintuvėlio ženklas“, ne žodį.
# - „iPhone“: „Swipe down from the upper-right corner“ (su „Face ID“), „Swipe up from the bottom“ (su pagrindiniu
#   mygtuku), „Tap the Flashlight button to turn it on, and tap it again to turn it off“; užrakintame ekrane –
#   „Press and hold the Flashlight button in the bottom-left corner“ (https://support.apple.com/105001).
# - „Samsung“ („One UI 8.5“): greitasis skydelis atsidaro braukus žemyn nuo viršutinio dešiniojo kampo (Samsung lt
#   puslapis, patikrino koordinatorius 2026-12-25).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/torch-*.svg).
id: 47-flashlight
status: published
order: 32
group: device
reviewed: 2026-12-24
title: Įjunkite žibintuvėlį telefone
summary: Tamsi laiptinė ar raktas, nukritęs po sėdyne? Telefonas turi žibintuvėlį, ir jį įjungsite per dvi sekundes.
minutes: 2
recipe: how-to
level: start
teaches: [flashlight]
skills: {flashlight: Įjungti žibintuvėlį telefone}
platforms: [android, iphone]
short:
  - „Android“ telefone braukite nuo ekrano viršaus žemyn („Samsung“ telefone – nuo viršutinio dešiniojo kampo) ir paspauskite žibintuvėlio ženklą.
  - „iPhone“ telefone braukite žemyn nuo viršutinio dešiniojo kampo (telefone su apvaliu mygtuku apačioje – aukštyn nuo apačios) ir paspauskite žibintuvėlio ženklą.
  - Išjungsite paspaudę tą patį ženklą dar kartą.
steps:
  - title: Kada to reikia
    kind: read
    text: Telefono nugarėlėje yra lemputė. Ji padės tamsoje rasti rakto skylutę, laiptus ar nukritusį daiktą.
    example:
      call:
        - them: Laiptinėje vėl nedega šviesa, nieko nematau.
        - me: Įsijunk žibintuvėlį telefone.
  - title: Įjunkite šviesą
    kind: do
    only: [android]
    away: none
    text: |
      Braukite pirštu nuo pat ekrano viršaus žemyn (1). Paspauskite žibintuvėlio ženklą (2). Išjungsite paspaudę jį dar kartą. Skydelį uždarysite perbraukę aukštyn.

      „Samsung“ telefone braukite žemyn nuo viršutinio dešiniojo kampo.
    image:
      src: media/shared/basics/torch-android.svg
      alt: 'Du „Android“ telefonai. 1 – apibrėžtas ekrano viršus ir rodyklė žemyn. 2 – tamsiame skydelyje mygtukas su žibintuvėlio ženklu padidintas ir apibrėžtas.'
    tip: Ženklo nematote? Braukite žemyn dar kartą, ir skydelis išsiskleis visas.
  - title: Įjunkite šviesą
    kind: do
    only: [iphone]
    away: none
    text: |
      Braukite pirštu žemyn nuo viršutinio dešiniojo kampo (1). Paspauskite žibintuvėlio ženklą (2). Išjungsite paspaudę jį dar kartą. Skydelį uždarysite paspaudę tuščią vietą.
    image:
      src: media/shared/basics/torch-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apibrėžtas viršutinis dešinysis ekrano kampas ir rodyklė žemyn. 2 – skydelyje apvalus mygtukas su žibintuvėlio ženklu padidintas ir apibrėžtas.'
    tip: 'Telefone su apvaliu mygtuku apačioje braukite aukštyn nuo ekrano apačios. Užrakintame ekrane žibintuvėlio ženklas yra apačioje kairėje: paspauskite jį ir palaikykite. Dauguma „iPad“ planšečių žibintuvėlio neturi – pasinaudokite telefonu.'
---
Šviesa dega, kol jos neišjungiate, ir eikvoja akumuliatorių. Nebereikia? Išjunkite iš karto.
