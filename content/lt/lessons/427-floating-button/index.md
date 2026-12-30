---
# Telefono pamoka: ekrane kabo apvalus mygtukas, kuris niekur nedingsta („iPhone“ – „AssistiveTouch“, „Android“ –
#   pritaikomumo mygtukas); nustumti jį arba išjungti. Ne mokinio tekstas.
# Kodėl ši pamoka: mygtukas įsijungia netyčia (pvz., trigubu mygtuko paspaudimu), uždengia programų dalį ir
#   neišnyksta perjungus programą, todėl atrodo kaip virusas ar gedimas. Kaimynė: 235 (išjungti ekrano skaitytuvą).
# Faktai (skaityta 2026-12-28):
# - „Apple“ „iPhone“ naudotojo vadovas iph96b21954 („„iPhone“ funkcijos „AssistiveTouch“ naudojimas“, lietuviškai):
#   „Nustatymai“ › „Prieinamumas“ › „Palietimas“ › „AssistiveTouch“, išjungiama tuo pačiu jungikliu; mygtuką galima
#   nutempti į kitą ekrano kraštą. Kitame to paties vadovo puslapyje (iph145eba8e9) ta pati eilutė vadinama
#   „Lietimas“, todėl tekste – „Lietimas“, o patarime – „Palietimas“ (kaip 418 pamokoje).
# - „Android“ pritaikomumo pagalba 7650693 (lietuviškai): plūduriuojantis pritaikomumo mygtukas; „Android 14“ ir
#   naujesnėse versijose jį pašalina palaikius ir nutempus į „Pašalinti“; kitaip – „Nustatymai“ › „Pritaikomumas“ ›
#   funkcija › nuimti sparčiojo klavišo varnelę › „Išsaugoti“; nutemptas prie krašto mygtukas susitraukia.
# Paveikslėliai – piešiniai be žodžių (media/shared/floatbutton/).
id: 427-floating-button
status: published
unverified: "„iPhone“ eilutės „Lietimas“ ar „Palietimas“ pavadinimas tikrame ekrane nepatikrintas; senesnių „Android“ versijų eilučių pavadinimai nepatikrinti; ekranai nupiešti pagal pagalbą"
order: 696
group: device
reviewed: 2026-12-28
title: Ekrane kabo apvalus mygtukas? Paslėpkite jį
summary: Ekrano krašte atsirado apvalus mygtukas ir niekur nedingsta? Telefonas nesugedo – netyčia įsijungė pagalbos funkcija. Mygtuką galite nustumti į šalį arba visai išjungti.
minutes: 2
recipe: how-to
level: everyday
teaches: [floating-button-off]
skills: {floating-button-off: Paslėpti ekrane kabantį apvalų mygtuką}
platforms: [android, iphone]
short:
  - Tai pagalbos funkcija, kuri įsijungė netyčia. Telefonas nesugedo.
  - Mygtukas tik kabo ne vietoje? Paspauskite mygtuką ir neatleisdami nutempkite jį kitur.
  - „iPhone“ telefone atidarykite programėlę „Nustatymai“ › „Prieinamumas“ › „Lietimas“ › „AssistiveTouch“ ir išjunkite jungiklį.
  - „Android“ telefone paspauskite mygtuką ir neatleisdami nutempkite jį ant ženklo „Pašalinti“ ekrano apačioje.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Ekrano krašte kabo apvalus mygtukas ir nedingsta net perjungus programėlę. „iPhone“ telefone tai pilkas „AssistiveTouch“ mygtukas, „Android“ telefone – pritaikomumo mygtukas su žmogeliuko ženklu. Jie padeda tiems, kam sunku spausti telefono mygtukus, bet dažnai įsijungia netyčia.
    image:
      src: media/shared/floatbutton/seen.svg
      alt: 'Du telefonai su programėlėmis. Kairiojo ekrano dešinėje kabo pilkas apvalus mygtukas su baltais ratais. Dešiniojo – apvalus mygtukas su žmogeliuko ženklu.'
  - title: Išjunkite mygtuką
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite programėlę „Nustatymai“ › „Prieinamumas“ › „Lietimas“ ir paspauskite **AssistiveTouch** (1). Išjunkite jungiklį **AssistiveTouch** (2). Mygtukas dings.
    image:
      src: media/shared/floatbutton/iphone.svg
      alt: 'Du telefonai. 1 – sąraše apibrėžta pirmoji eilutė. 2 – kitame ekrane apibrėžta eilutė su įjungtu jungikliu, apačioje dar matyti apvalus mygtukas.'
      marked: [AssistiveTouch]
    tip: Nerandate eilutės „Lietimas“? Slinkite sąrašu žemyn – ji gali vadintis „Palietimas“. Norite mygtuką palikti? Paspauskite jį ir tempkite – nustumsite į patogesnę vietą.
  - title: Pašalinkite mygtuką
    kind: do
    away: true
    only: [android]
    text: Paspauskite mygtuką ir neatleisdami tempkite jį žemyn (1). Ekrano apačioje pasirodys ženklas **Pašalinti** – nutempkite mygtuką ant jo ir pakelkite pirštą (2).
    image:
      src: media/shared/floatbutton/android.svg
      alt: 'Telefonas. 1 – apibrėžtas apvalus mygtukas su žmogeliuko ženklu, nuo jo žemyn veda punktyrinė linija. 2 – ekrano apačioje apibrėžtas tamsus ratas su kryželiu.'
      marked: [Pašalinti]
    tip: Ženklas nepasirodė? Atidarykite programėlę „Nustatymai“ › „Pritaikomumas“, raskite įjungtą funkciją ir išjunkite jos spartųjį klavišą. Norite mygtuką palikti? Nutempkite jį prie ekrano krašto – jis susitrauks.
---
Telefonas dar ir viską skaito balsu? [Išjunkite ekrano skaitytuvą](lesson:235-screen-reader-off).
