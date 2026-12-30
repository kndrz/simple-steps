---
# Telefono pamoka: ilgiau palaikius šoninį mygtuką, iššoka balso padėjėjas („Gemini“, „Siri“) – atjungti jį nuo
#   mygtuko. Ne mokinio tekstas.
# Kodėl ši pamoka: mygtukas netyčia palaikomas kišenėje ar rankoje, telefonas ima klausytis, ir atrodo, kad jis
#   veikia pats.
# Faktai (skaityta 2026-12-28):
# - „Gemini“ pagalba 16938321 (lietuviškai), „„Gemini“ pašalinimas iš maitinimo mygtuko“: „Palieskite Sistema ir tada
#   Gestai ir tada Paspauskite ir palaikykite maitinimo mygtuką“; „Pasirinkite veiksmą, kurį norite atlikti paspaudę ir
#   palaikę maitinimo mygtuką“; „komanda „Skaitmeninis pagelbiklis“ atidaro numatytąją skaitmeninio pagelbiklio
#   programą“; nerandant – ieškoti „maitinimas“, „šoninis mygtukas“ arba „gestas“. Kitos parinkties (išjungimo
#   meniu) pavadinimo pagalba nenurodo.
# - „Samsung“ pagalba (anglų k., saugoma kopija): „Advanced features“ › „Side button“ › „Press and hold“ – iš
#   pradžių „Gemini“, galima pakeisti į išjungimo meniu. Lietuviški žodžiai nepatikrinti (žr. unverified).
# - „Apple“ „iPhone“ naudotojo vadovas iphc28624b81abc (iOS 27, lietuviškai): „Nustatymai“ › „Siri“ › „Užklausos“,
#   jungiklis „Suaktyvinti „Siri“ šoniniu mygtuku“; balsu: prie „Siri“ arba „Hey Siri“ – „Išjungta“.
# Paveikslėliai – piešiniai be žodžių (media/shared/assistant/).
id: 409-assistant-button
status: published
unverified: "„Samsung“ ir kitų telefonų nustatymai gali vadintis kitaip; nustatymų ekranai nupiešti pagal pagalbą"
order: 678
group: device
reviewed: 2026-12-28
title: Palaikius šoninį mygtuką, prabyla balso padėjėjas? Atjunkite jį nuo mygtuko
summary: Ilgiau palaikius šoninį mygtuką, įsijungia „Gemini“ ar „Siri“ ir ima jūsų klausytis. Jei jums to nereikia, padėjėją galima atjungti nuo mygtuko.
minutes: 3
recipe: how-to
level: everyday
teaches: [assistant-button]
uses: [settings-search]
skills: {assistant-button: Atjungti balso padėjėją nuo šoninio mygtuko}
platforms: [android, iphone]
short:
  - Telefonas nesugedo – ilgiau palaikius šoninį mygtuką, įsijungia balso padėjėjas.
  - „Android“ telefone atidarykite programėlę „Nustatymai“ › „Sistema“ › „Gestai“ › „Paspauskite ir palaikykite maitinimo mygtuką“. Vietoj skaitmeninio pagelbiklio pasirinkite išjungimo meniu.
  - „iPhone“ telefone atidarykite programėlę „Nustatymai“ › „Siri“ › „Užklausos“. Išjunkite „Siri“ iškvietimą šoniniu mygtuku.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Ilgiau palaikius šoninį mygtuką, ekrano apačioje iššoka nedidelis langas, ir telefonas ima jūsų klausytis. Tai balso padėjėjas – „Gemini“ ar „Siri“. Dažniausiai jis įsijungia netyčia, kai mygtuką prispaudžiate kišenėje ar laikydami telefoną.
    image:
      src: media/shared/assistant/side-key.svg
      alt: 'Telefonas su pradžios ekranu, apačioje – nedidelis baltas langas su spalvota juostele ir mikrofonu. Pirštas laiko nuspaustą mygtuką telefono šone.'
  - title: Atjunkite nuo mygtuko
    kind: do
    away: true
    only: [android]
    text: Atidarykite programėlę „Nustatymai“ › „Sistema“ › **Gestai** (1) › „Paspauskite ir palaikykite maitinimo mygtuką“. Vietoj eilutės „Skaitmeninis pagelbiklis“ pasirinkite kitą – išjungimo meniu (2).
    image:
      src: media/shared/assistant/android.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su rankos ženklu. 2 – kitame ekrane, po telefono su pažymėtu šoniniu mygtuku piešiniu, dvi pasirinkimo eilutės: pažymėta pirmoji, apibrėžta antroji.'
      marked: [Gestai]
    tip: Nerandate? Nustatymų paieškoje įrašykite „šoninis mygtukas“ arba „maitinimas“.
  - title: Atjunkite nuo mygtuko
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite programėlę „Nustatymai“, paspauskite **Siri** (1), tada „Užklausos“. Išjunkite jungiklį **Suaktyvinti „Siri“ šoniniu mygtuku** (2).
    image:
      src: media/shared/assistant/iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – sąraše apibrėžta eilutė su spalvotu apskritimu. 2 – kitame ekrane apibrėžta eilutė su įjungtu jungikliu.'
      marked: [Siri, Suaktyvinti „Siri“ šoniniu mygtuku]
    tip: „Siri“ atsiliepia, nors mygtuko nespaudėte? Toje pačioje vietoje prie užrašo „Siri“ arba „Hey Siri“ pasirinkite „Išjungta“.
---
Telefonas pradėjo skaityti balsu viską, kas ekrane? Tai kitas nustatymas – [ekrano skaitytuvas](lesson:235-screen-reader-off).
