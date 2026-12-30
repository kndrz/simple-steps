---
# Telefono pamoka: ekranas netyčia priartėjo ir matosi tik dalis – išjungti didinimą („Android“) ar mastelio keitimą
#   („iPhone“). Ne mokinio tekstas.
# Kodėl ši pamoka: trigubas paspaudimas, dvigubas paspaudimas trimis pirštais ar pritaikomumo mygtukas netyčia
#   padidina visą ekraną, ir nieko nepavyksta paspausti kaip įprasta. Atrodo, kad telefonas sugedo.
# Faktai (skaityta 2026-12-28):
# - „Android“ pritaikomumo pagalba 6006949 (lietuviškai): „Palieskite Pritaikomumas ir tada Didinimas“; „Įjunkite
#   parinktį Didinimo spartusis klavišas“; spartieji būdai – pritaikomumo mygtukas ekrano apačioje, „paspauskite ir
#   palaikykite abu garsumo klavišus“, „sparčiai palieskite ekraną tris kartus“; „Jei norite sustabdyti didinimo
#   funkciją, naudokite didinimo spartųjį klavišą dar kartą“; „Judėkite ekrane vilkdami dviem pirštais“.
# - „Apple“ „iPhone“ naudotojo vadovas iph3e2e367e (iOS 27, lietuviškai): „Nustatymai“ > „Prieinamumas“ >
#   „Mastelio keitimas“, jungiklis „Mastelio keitimas“; „Dukart bakstelėkite ekraną trim pirštais“; viso ekrano
#   mastelyje „vilkite ekraną trimis pirštais“.
# Paveikslėliai – piešiniai be žodžių (media/shared/screenzoom/).
id: 408-screen-zoom
status: published
unverified: "„Samsung“ ir kitų telefonų eilutės gali vadintis kitaip; nustatymų ekranai nupiešti pagal pagalbą"
order: 677
group: device
reviewed: 2026-12-28
title: Ekranas priartėjo ir matyti tik dalis? Grąžinkite įprastą dydį
summary: Netyčia įsijungęs didinimas padidina visą ekraną, ir nieko nepavyksta paspausti kaip įprasta. Jį išjungia tas pats judesys, kuris įjungė, o nustatymuose jį galima išjungti visam laikui.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-zoom]
uses: [settings-search]
skills: {screen-zoom: Išjungti netyčia įsijungusį ekrano didinimą}
platforms: [android, iphone]
short:
  - Telefonas nesugedo – įsijungė didinimas. Jį išjungia tas pats judesys, kuris įjungė.
  - „iPhone“ telefone dukart paspauskite ekraną trimis pirštais.
  - „Android“ telefone paspauskite žmogaus ženklą ekrano apačioje. Jo nėra? Greitai tris kartus paspauskite ekraną.
  - Kad didinimas neįsijungtų vėl, išjunkite jį nustatymuose.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Ekranas staiga priartėja – matyti tik kelios didelės programėlės, o paspaudimai neveikia kaip įprasta. Tai didinimas, skirtas tiems, kam sunku įžiūrėti smulkų tekstą. Dažniausiai jis įsijungia, kai keliais pirštais ar kelis kartus greitai paspaudžiate ekraną.
    image:
      src: media/shared/screenzoom/zoomed.svg
      alt: 'Du telefonai. Kairėje – pradžios ekranas su programėlių piktogramomis. Dešinėje – tas pats ekranas, tik labai priartintas: matyti kelios didelės programėlės, nukirptos kraštuose.'
  - title: Grąžinkite dydį
    kind: do
    away: true
    only: [android]
    text: Ekrano apačioje paspauskite žmogaus ženklą (1) – ekranas grįš į įprastą dydį. Ženklo nėra? Greitai tris kartus paspauskite ekraną arba palaikykite nuspaudę abu garsumo mygtukus.
    image:
      src: media/shared/screenzoom/android-button.svg
      alt: 'Telefonas su priartintu ekranu. 1 – apačioje dešinėje apibrėžtas apvalus mygtukas su žmogaus ženklu.'
    tip: Norite pamatyti, kas už krašto? Vilkite ekraną dviem pirštais.
  - title: Kad neįsijungtų vėl
    kind: do
    away: true
    only: [android]
    text: Atidarykite programėlę „Nustatymai“ › „Pritaikomumas“ ir paspauskite **Didinimas** (1). Išjunkite jungiklį **Didinimo spartusis klavišas** (2).
    image:
      src: media/shared/screenzoom/android-settings.svg
      alt: 'Du telefonai. 1 – sąraše apibrėžta eilutė su didinamojo stiklo ženklu. 2 – kitame ekrane apibrėžta eilutė su įjungtu jungikliu.'
      marked: [Didinimas, Didinimo spartusis klavišas]
    tip: Nerandate? Nustatymų paieškoje įrašykite „didinimas“.
  - title: Grąžinkite dydį
    kind: do
    away: true
    only: [iphone]
    text: Dukart paspauskite ekraną trimis pirštais iš karto (1) – ekranas grįš į įprastą dydį.
    image:
      src: media/shared/screenzoom/iphone-fingers.svg
      alt: '„iPhone“ su priartintu ekranu. 1 – apibrėžti trys pirštų galiukai ekrano viduryje, virš jų – du lankeliai.'
    tip: Norite pamatyti, kas už krašto? Vilkite ekraną trimis pirštais.
  - title: Kad neįsijungtų vėl
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite programėlę „Nustatymai“ › „Prieinamumas“ ir paspauskite **Mastelio keitimas** (1). Išjunkite jungiklį viršuje (2).
    image:
      src: media/shared/screenzoom/iphone-settings.svg
      alt: 'Du „iPhone“ ekranai. 1 – sąraše apibrėžta eilutė su didinamojo stiklo ženklu juodame langelyje. 2 – kitame ekrane viršuje apibrėžta eilutė su įjungtu jungikliu.'
      marked: [Mastelio keitimas]
---
Ekranas ne priartėjo, o tapo pilkas ar kaip negatyvas? [Grąžinkite spalvas](lesson:395-screen-colours). Telefonas pradėjo viską skaityti balsu? [Išjunkite ekrano skaitytuvą](lesson:235-screen-reader-off).
