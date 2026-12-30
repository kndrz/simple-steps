---
# Įrenginio pamoka: užrakinti ekrano padėtį, kad skaitant gulint ekranas nepasisuktų ant šono. Ne mokinio tekstas.
# Kodėl ši pamoka: atsigulus ar parodžius nuotrauką ekranas apsiverčia gulsčiai, ir žmogus nežino, kaip jį sustabdyti.
# Faktai (2026-12-26):
# - „Samsung“ (https://www.samsung.com/lt/support/mobile-devices/ka-daryti-jei-nepasisuka-telefono-ekranas/):
#   „Perbraukite telefono ekrane iš viršaus žemyn, kad atvertumėte Greitąjį nustatymų skydelį“; mygtukas
#   „Automatinis pasukimas“ įjungtas – mėlynas; išjungtas – pilkas ir rodo „Portreto režimas“ arba „Gulsčiasis
#   režimas“. Mygtuko nėra – „Daugiau parinkčių“ › „Redaguoti mygtukus“.
# - „Pixel“ / „Android“ („Google“ pagalba 6006961): „Nustatymai“ › „Ekranas ir palietimas“ › automatinis ekrano
#   pasukimas; greitųjų nustatymų mygtuko vardo lietuviškai niekas neperskaitė, todėl žingsnis remiasi „Samsung“
#   žodžiu, o „unverified“ tai sako.
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph3badf94ec/ios): „Atidarykite „Valdymo centrą““ ir
#   bakstelėkite „Fiksuoti orientaciją“; „Mygtukas yra raudonas, kai orientacija užfiksuota, ir pilkas, kai ji
#   neužfiksuota“; tada būsenos juostoje rodomas jo ženklas. Valdymo centras – perbraukti žemyn nuo viršutinio dešiniojo
#   kampo (https://support.apple.com/118226); su pradžios mygtuku – aukštyn nuo apačios.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/rotate/).
id: 93-rotation-lock
status: published
order: 325
group: device
reviewed: 2026-12-26
unverified: "„Android“ mygtuko vardas – iš „Samsung“ pagalbos; kituose telefonuose jo niekas nepatikrino"
title: Neleiskite ekranui suktis ant šono
summary: Atsigulus skaityti, ekranas apsiverčia gulsčiai? Užrakinkite jo padėtį vienu mygtuku – ir jis liks stačias.
minutes: 2
recipe: how-to
level: start
teaches: [rotation-lock]
skills: {rotation-lock: Užrakinti ekrano padėtį}
platforms: [android, iphone]
short:
  - „Android“ telefone perbraukite iš ekrano viršaus žemyn („Samsung“ telefone – nuo viršutinio dešiniojo kampo). Paspauskite „Automatinis pasukimas“ – mygtukas taps pilkas.
  - „iPhone“ telefone perbraukite žemyn nuo viršutinio dešiniojo kampo (telefone su apvaliu mygtuku apačioje – aukštyn nuo ekrano apačios). Paspauskite mygtuką su spyna ir rodykle ratu – jis taps raudonas.
  - Norite žiūrėti vaizdo įrašą gulsčiai? Paspauskite tą patį mygtuką dar kartą.
steps:
  - title: Kodėl ekranas sukasi?
    kind: read
    text: Telefonas jaučia, kaip jį laikote, ir pasuka ekraną. Gulint ar rodant nuotrauką tai trukdo.
    compare:
      - text: Laikyti telefoną tiesiai
        why: Ranka pavargsta, o gulint nepatogu.
        good: false
      - text: Kaskart pasukti telefoną atgal
        why: Ekranas vėl apsivers, vos pajudinsite ranką.
        good: false
      - text: Užrakinti ekrano padėtį
        why: Tinka. Ekranas liks stačias, kad ir kaip laikytumėte telefoną.
        good: true
  - title: Užrakinkite padėtį
    kind: do
    only: [android]
    away: none
    text: |
      Perbraukite iš ekrano viršaus žemyn (1). Paspauskite **Automatinis pasukimas** (2) – mygtukas taps pilkas.

      „Samsung“ telefone perbraukite žemyn nuo viršutinio dešiniojo kampo.
    image:
      src: media/shared/rotate/rotate-android.svg
      alt: 'Telefonas su greitųjų nustatymų mygtukais. 1 – rodyklė žemyn nuo ekrano viršaus. 2 – apibrėžtas spalvotas mygtukas su rodykle ratu.'
      marked: [Automatinis pasukimas]
    tip: Mygtuko nematote? Perbraukite žemyn dar kartą – atsidarys visi mygtukai. „Samsung“ telefone jį pridėsite paspaudę „Daugiau parinkčių“, tada „Redaguoti mygtukus“. Išjungus pasukimą, ant mygtuko parašyta „Portreto režimas“ – taip ir turi būti.
  - title: Užrakinkite padėtį
    kind: do
    only: [iphone]
    away: none
    text: Perbraukite žemyn nuo viršutinio dešiniojo ekrano kampo (1). Paspauskite mygtuką su spyna ir rodykle ratu (2) – jis taps raudonas.
    image:
      src: media/shared/rotate/rotate-iphone.svg
      alt: '„iPhone“ valdymo centras. 1 – rodyklė žemyn nuo viršutinio dešiniojo kampo. 2 – apibrėžtas pilkas mygtukas su spyna ir rodykle ratu.'
      marked: [mygtuką su spyna ir rodykle ratu]
    tip: Telefonas su apvaliu mygtuku apačioje? Perbraukite aukštyn nuo ekrano apačios. Mygtukas vadinasi „Fiksuoti orientaciją“.
  - title: Patikrinkite
    kind: do
    away: none
    text: Pasukite telefoną ant šono (1). Ekranas neturi pasisukti – tekstas liks, koks buvo.
    image:
      src: media/shared/rotate/rotate-check.svg
      alt: 'Telefonas ant šono. 1 – apibrėžtas visas telefonas, jo tekstas liko stačias kartu su telefonu. Šalia – žalia varnelė.'
    tip: Vis tiek sukasi? Mygtukas dar neužrakino padėties – paspauskite jį dar kartą ir pažiūrėkite, kokios jis spalvos.
---
Norite žiūrėti vaizdo įrašą per visą ekraną gulsčiai? Paspauskite tą patį mygtuką dar kartą, o baigę – vėl užrakinkite.
