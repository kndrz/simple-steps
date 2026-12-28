---
# Telefono pamoka: ekrano vaizdas nusileido iki pusės – tai „iPhone“ „Pasiekiamumas“ arba „Android“ vienos rankos
#   režimas; grąžinti vaizdą ir, jei trukdo, išjungti funkciją. Ne mokinio tekstas.
# Kodėl ši pamoka: braukus žemyn ties apatiniu kraštu, visas vaizdas nusileidžia, kad nykščiu pasiektumėte viršų;
#   viršuje lieka tuščia, ir atrodo, kad ekranas sugedo.
# Faktai (skaityta 2026-12-28):
# - „Apple“ „iPhone“ naudotojo vadovas iph145eba8e9 (iOS 27, lietuviškai) „Pasiekite „iPhone“ ekrano viršų viena
#   ranka“: „Nustatymai“ › „Prieinamumas“ › „Lietimas“ › „Pasiekiamumas“; „perbraukite žemyn ties apatiniu ekrano
#   kraštu“; „Norėdami grįžti į visą ekraną, palieskite viršutinę ekrano dalį.“
# - „Android“ pritaikomumo pagalba 12652418 (lietuviškai): nustatymuose ieškoti „Vienos rankos režimas“, jungiklis
#   „Naudoti vienos rankos režimą“. Kaip grąžinti vaizdą, pagalba nerašo; „Android Central“ (2021): paspausti viršutinę
#   ekrano dalį arba braukti aukštyn nuo apačios (žr. unverified).
# - „Samsung“ pagalba ANS10001927 (angliškai): „Settings“ › „Advanced features“ › „One-handed mode“, jungiklis
#   viršuje; vaizdas sumažėja; „If your screen turns off or if you lock your phone, the display will revert to its
#   original size.“
# Paveikslėliai – piešiniai be žodžių (media/shared/reach/).
id: 418-screen-slid
status: published
unverified: "kaip „Android“ telefone grąžinti vaizdą, „Google“ pagalba nerašo; „Samsung“ eilučių pavadinimai lietuviškai nepatikrinti; ekranai nupiešti pagal pagalbą"
order: 687
group: device
reviewed: 2026-12-28
title: Telefono vaizdas nusileido žemyn? Grąžinkite jį į vietą
summary: Viršuje staiga tuščia, o programėlės nusileido iki ekrano vidurio? Telefonas nesugedo – įsijungė vienos rankos režimas. Vienu paspaudimu grąžinsite vaizdą, o nustatymuose šį režimą išjungsite.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-slid]
uses: [settings-search]
skills: {screen-slid: Grąžinti nusileidusį telefono vaizdą}
platforms: [android, iphone]
short:
  - Telefonas nesugedo – įsijungė vienos rankos režimas. Jis nuleidžia vaizdą, kad nykščiu pasiektumėte viršų.
  - Paspauskite tuščią ekrano viršų – vaizdas grįš į vietą.
  - Kad neįsijungtų vėl, „iPhone“ telefone atidarykite programėlę „Nustatymai“ › „Prieinamumas“ › „Lietimas“ ir išjunkite jungiklį „Pasiekiamumas“.
  - „Android“ telefone nustatymų paieškoje parašykite „Vienos rankos režimas“ ir išjunkite jungiklį.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Viršutinė ekrano pusė staiga tuščia, o programėlės nusileido žemyn. Tai vienos rankos režimas – jis nuleidžia vaizdą, kad nykščiu pasiektumėte viršų. Dažniausiai jis įsijungia, kai netyčia braukiate žemyn ties apatiniu ekrano kraštu.
    image:
      src: media/shared/reach/slid.svg
      alt: 'Du telefonai, tarp jų rodyklė. Kairėje – įprastas pagrindinis ekranas. Dešinėje – tas pats ekranas nusileidęs: viršutinė pusė tuščia, programėlės apačioje.'
  - title: Grąžinkite vaizdą
    kind: do
    away: true
    only: [iphone]
    text: Paspauskite tuščią ekrano viršų (1). Vaizdas grįš į vietą.
    image:
      src: media/shared/reach/back-iphone.svg
      alt: 'Telefonas, kurio vaizdas nusileidęs. 1 – apibrėžta tuščia viršutinė ekrano dalis.'
  - title: Grąžinkite vaizdą
    kind: do
    away: true
    only: [android]
    text: Paspauskite tuščią ekrano viršų (1) arba braukite aukštyn nuo apatinio krašto. Vaizdas grįš į vietą.
    image:
      src: media/shared/reach/back-android.svg
      alt: 'Telefonas, kurio vaizdas nusileidęs. 1 – apibrėžta tuščia viršutinė ekrano dalis.'
    tip: „Samsung“ telefone visas vaizdas susitraukė į kampą? Užrakinkite telefoną ir vėl atrakinkite – vaizdas grįš į įprastą dydį.
  - title: Kad neįsijungtų vėl
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite programėlę „Nustatymai“ › „Prieinamumas“ ir paspauskite **Lietimas** (1). Išjunkite jungiklį **Pasiekiamumas** (2).
    image:
      src: media/shared/reach/settings-iphone.svg
      alt: 'Du telefonai. 1 – sąraše apibrėžta eilutė su rankos ženklu. 2 – kitame ekrane apibrėžta eilutė su įjungtu jungikliu.'
      marked: [Lietimas, Pasiekiamumas]
    tip: Nerandate eilutės „Lietimas“? Slinkite sąrašu žemyn – ji gali vadintis „Palietimas“.
  - title: Kad neįsijungtų vėl
    kind: do
    away: true
    only: [android]
    text: Atidarykite programėlę „Nustatymai“. Viršuje paspauskite paieškos laukelį, parašykite „Vienos rankos režimas“ ir atidarykite pirmąją rastą eilutę (1). Išjunkite jungiklį **Naudoti vienos rankos režimą** (2).
    image:
      src: media/shared/reach/settings-android.svg
      alt: 'Du telefonai. 1 – nustatymų paieškos rezultatuose apibrėžta pirmoji eilutė. 2 – kitame ekrane apibrėžta eilutė su įjungtu jungikliu.'
      marked: [Naudoti vienos rankos režimą]
    tip: „Samsung“ telefone išjunkite jungiklį šio puslapio viršuje.
---
Norite rašyti viena ranka? Klaviatūrą galima [priglausti prie krašto](lesson:340-one-handed-keyboard).
