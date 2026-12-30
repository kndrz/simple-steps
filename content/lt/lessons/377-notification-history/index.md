---
# Telefono pamoka: per klaidą perbrauktas pranešimas – kur jį rasti: „Android“ pranešimų istorija, „iPhone“ pranešimų
#   centras. Ne mokinio tekstas.
# Kodėl ši pamoka: kodas, kurjerio laikas ar žinutė dingsta vienu brūkštelėjimu, ir žmogus nežino, kur jų ieškoti.
#   55 pamoka moko nutildyti įkyrias programėles.
# Faktai (skaityta 2026-12-28):
# - „Pixel“ pagalba 16785488 (lietuviškai): „Palieskite Pranešimai ... Pranešimų istorija“, „Įjunkite arba išjunkite
#   parinktį Naudoti pranešimų istoriją“; peržiūra – „Perbraukite žemyn nuo ekrano viršaus“, „Slinkite į sąrašo
#   apačią“, „Palieskite „Istorija““. Angliška versija: telefonas saugo paskutinių 24 valandų pranešimus; paspaudus
#   įrašą atsidaro programėlė.
# - „Samsung“ pagalba (angliškai): Settings › Notifications › Advanced settings › Notification history. Lietuviškų
#   žodžių niekas nematė, todėl patarime – paieška nustatymuose, kaip 134 pamokoje.
# - „Apple“ „iPhone“ naudotojo vadovas iph6534c01bc (iOS 27): „Užrakintame ekrane: perbraukite aukštyn nuo ekrano
#   vidurio“; kituose ekranuose – angliškai „Swipe down from the top-left corner“ (lietuviškame vadove klaidingai
#   „dešiniojo“); „Tada slinkdami aukštyn galite matyti senesnius pranešimus, jei jų yra“; išvalyti – „Išvalyti“.
# Paveikslėliai – piešiniai be žodžių (media/shared/nothist/).
id: 377-notification-history
status: published
unverified: "„Android“ ekranai nupiešti pagal „Pixel“ pagalbą; kitų telefonų eilučių vardai lietuviškai nesutikrinti"
order: 646
group: device
reviewed: 2026-12-28
title: Perbraukėte pranešimą per klaidą? Raskite jį vėl
summary: Pranešimas dingo vienu brūkštelėjimu? „Android“ telefone jį rasite pranešimų istorijoje, „iPhone“ – pranešimų centre.
minutes: 3
recipe: how-to
level: everyday
teaches: [notification-history]
uses: [app-notifications]
skills: {notification-history: Rasti dingusį pranešimą}
platforms: [android, iphone]
short:
  - „Android“ telefone pranešimų istoriją įjunkite iš anksto – ji saugo paskutinės paros pranešimus.
  - Istoriją atidarysite nuleidę pranešimus ir apačioje paspaudę „Istorija“.
  - „iPhone“ telefone senesni pranešimai lieka pranešimų centre – perbraukite žemyn nuo viršutinio kairiojo kampo.
  - Išvalyto pranešimo nebėra – atidarykite programėlę, iš kurios jis atėjo.
steps:
  - title: Kur dingsta pranešimai
    kind: read
    text: Kurjeris atsiuntė pristatymo laiką, o jūs pranešimą perbraukėte jo neperskaitę. Kur jo ieškoti?
    compare:
      - text: „Android“ telefono pranešimų istorijoje
        why: Taip, jei istorija įjungta. Ji saugo paskutinės paros pranešimus.
        good: true
      - text: Programėlėje, iš kurios jis atėjo
        why: Taip – žinutė ar laiškas tebėra ten, net jei pranešimo nebėra.
        good: true
      - text: Niekur – jis dingo visam laikui
        why: Ne. Dingsta tik pranešimas, o pati žinutė lieka programėlėje.
        good: false
  - title: Įjunkite pranešimų istoriją
    kind: do
    away: true
    only: [android]
    text: Atidarykite programėlę „Nustatymai“ › „Pranešimai“ › „Pranešimų istorija“. Įjunkite jungiklį **Naudoti pranešimų istoriją** (1).
    image:
      src: media/shared/nothist/switch-android.svg
      alt: 'Telefone – nustatymų puslapis. 1 – viršuje apibrėžta plati eilutė su įjungtu mėlynu jungikliu.'
      marked: [Naudoti pranešimų istoriją]
    tip: Eilutės nerandate? Nustatymų viršuje, paieškoje, įrašykite „istorija“.
  - title: Raskite dingusį pranešimą
    kind: do
    away: true
    only: [android]
    text: Perbraukite žemyn nuo ekrano viršaus. Pranešimų apačioje paspauskite **Istorija** (1). Paspauskite pranešimą (2) – atsidarys programėlė.
    image:
      src: media/shared/nothist/open-android.svg
      alt: 'Du telefonai. 1 – nuleistų pranešimų apačioje kairėje apibrėžtas mygtukas su laikrodžio ženklu. 2 – istorijos sąraše apibrėžtas antrasis pranešimas.'
      marked: [Istorija]
    tip: Istorija saugo pranešimus tik nuo tada, kai ją įjungėte, ir tik parą. Senesnio ieškokite programėlėje.
  - title: Atidarykite pranešimų centrą
    kind: do
    away: true
    only: [iphone]
    text: Perbraukite žemyn nuo viršutinio kairiojo ekrano kampo (1). Atsiras pranešimų centras.
    image:
      src: media/shared/nothist/centre-open.svg
      alt: 'Telefone tamsiame fone – laikrodis ir pranešimai. 1 – viršutiniame kairiajame kampe apibrėžta rodyklė žemyn.'
    tip: Užrakintame ekrane perbraukite aukštyn nuo ekrano vidurio.
  - title: Raskite senesnį pranešimą
    kind: do
    away: true
    only: [iphone]
    text: Slinkite aukštyn (1) – pamatysite senesnius pranešimus. Paspauskite reikiamą (2) – atsidarys programėlė.
    image:
      src: media/shared/nothist/centre-older.svg
      alt: 'Telefone tamsiame fone – laikrodis ir pranešimai. 1 – apačioje apibrėžta rodyklė aukštyn. 2 – virš jos apibrėžta senesnių pranešimų krūvelė.'
    tip: Pranešimą išvalėte? Jo nebėra – atidarykite programėlę, iš kurios jis atėjo.
---
Kaip nutildyti programėlę, kuri siunčia per daug pranešimų, rodo pamoka [Išjunkite įkyrius programėlės pranešimus](lesson:55-app-notifications).
