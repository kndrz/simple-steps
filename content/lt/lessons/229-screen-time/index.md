---
# Įrenginio pamoka: pažiūrėti, kiek laiko šiandien naudojotės telefonu ir kokios programos tą laiką užėmė.
# Ne mokinio tekstas. Kodėl ši pamoka: žmogus nori žinoti, kur nueina valandos; telefonas jau skaičiuoja pats,
# liko tik pažiūrėti. Ramiai, be vertinimo: skaičius nei geras, nei blogas. Riboti (laikmačiai, prastova) – tik
# patarimuose. Ne 91 pamoka: ten – laikas, po kurio užgęsta ekranas („Ekrano skirtasis laikas“).
# Facts checked (2026-12-26):
# - „Android“: „Nustatymai“ › „Skaitmeninė gerovė“; „Diagramoje rodoma informacija apie tai, kaip šiandien
#   naudojote įrenginį“, „palieskite diagramą“, sąrašas „Įrenginio naudojimo laikas“; „Programų laikmačiai“
#   (https://support.google.com/android/answer/9346420?hl=lt, skaityta 2026-12-26). Visas eilutės vardas
#   „Skaitmeninė gerovė ir tėvų kontrolė“ (https://support.google.com/pixelphone/answer/9055704?hl=lt,
#   skaityta 2026-12-26). Paieška „gerovė“ randa eilutę, kad ir kur ji būtų sąraše.
# - „iPhone“: „Nustatymai“ › „Ekrano laikas“ › dienos vidurkio diagrama › „Savaitė“ / „Diena“; „Apple“ lt
#   „iPhone“ vadovas, iOS 27 (https://support.apple.com/lt-lt/guide/iphone/iphbfa595995/ios, skaityta
#   2026-12-26). „Programų ir svetainių veikla“, „Prastova“, „Programų apribojimai“
#   (https://support.apple.com/lt-lt/108806, skaityta 2026-12-26). applelocalization.com šiandien nepasiekiamas,
#   todėl iOS eilučių failai nepatikrinti; žodžio „Dienos vidurkis“ žingsnis nevardija – sako „diagramą“.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/screentime/): „Android“ nustatymai su
# paieškos laukeliu ir padidinti paieškos laukelis bei rezultato eilutė su apskritimo ženklu; „Android“ apskritimo
# diagrama su laiku 2:45 ir padidintas kitas ekranas: savaitės stulpeliai ir programų sąrašas su laikais;
# „iPhone“ nustatymai su padidinta smėlio laikrodžio eilute; „iPhone“ ekrano laiko diagrama ir padidintas kitas
# ekranas: dviejų dalių jungiklis viršuje (dešinioji dalis apibrėžta), stulpeliai ir programų sąrašas.
id: 229-screen-time
status: published
order: 498
group: device
reviewed: 2026-12-26
unverified: "Eilučių vardų ir diagramų niekas nepatikrino tikrame telefone; „Samsung“ – nė vieno lietuviško puslapio"
title: Pažiūrėkite, kiek laiko praleidžiate telefone
summary: Įdomu, kur nueina valandos? Telefonas skaičiuoja pats – pažiūrėkite, kiek laiko šiandien juo naudojotės ir kokiomis programėlėmis.
minutes: 2
recipe: how-to
level: confident
teaches: [screen-time]
skills: {screen-time: "Pažiūrėti, kiek laiko naudojatės telefonu"}
platforms: [android, iphone]
short:
  - Telefonas pats skaičiuoja, kiek laiko šiandien juo naudojotės ir kokiomis programėlėmis.
  - „Android“ telefone atidarykite programėlę „Nustatymai“, tada „Skaitmeninė gerovė ir tėvų kontrolė“ ir paspauskite diagramą.
  - „iPhone“ telefone atidarykite programėlę „Nustatymai“, tada „Ekrano laikas“, paspauskite diagramą ir pasirinkite „Diena“.
  - Skaičius nei geras, nei blogas – jis tik parodo, kur nueina laikas.
steps:
  - title: Kaip sužinoti, kur nueina laikas?
    kind: read
    text: |
      Telefonas pats skaičiuoja, kiek laiko įjungtas ekranas ir kokios programėlės tą laiką užima. Jis nieko nevertina – tik parodo.
    compare:
      - text: Spėti iš akies
        why: Dažnai apsirinkame – laikas telefone bėga nepastebimai.
        good: false
      - text: Skaičiuoti laikrodžiu
        why: Per daug vargo, ir vis tiek ką nors praleisite.
        good: false
      - text: Pažiūrėti telefono nustatymuose
        why: Tinka. Telefonas jau suskaičiavo – liko tik pažiūrėti.
        good: true
  - title: Atidarykite skaitmeninę gerovę
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Paieškoje (1) parašykite „gerovė“ ir paspauskite **Skaitmeninė gerovė ir tėvų kontrolė** (2).
    image:
      src: media/shared/screentime/open-android.svg
      alt: '„Android“ telefono nustatymai. Šalia padidinta: 1 – apibrėžtas paieškos laukelis su didinamuoju stiklu; 2 – paieškos rezultatuose apibrėžta eilutė su apskritimo ženklu.'
      marked: [paieškoje, Skaitmeninė gerovė ir tėvų kontrolė]
      unmarked: {Nustatymai: earlier}
    tip: Paieška nieko nerado? Slinkite nustatymų sąrašą žemyn iki eilutės su apskritimo ženklu. Telefono kalba – anglų? Parašykite „wellbeing“.
  - title: Paspauskite diagramą
    kind: do
    only: [android]
    away: true
    text: Apskritimo viduryje parašyta, kiek laiko šiandien naudojotės telefonu. Paspauskite apskritimą (1). Sąrašo viršuje – programėlė, kuri užėmė daugiausia laiko (2).
    image:
      src: media/shared/screentime/chart-android.svg
      alt: '„Android“ telefonas su spalvotu apskritimu, viduryje 2:45. 1 – apibrėžtas apskritimas. Šalia – kitas ekranas: programų sąrašas su laikais 1:20, 0:50, 0:25, 0:10; 2 – apibrėžta pirmoji eilutė.'
    tip: Norite apriboti kurią nors programėlę? Skaitmeninėje gerovėje yra „Programų laikmačiai“.
  - title: Atidarykite ekrano laiką
    kind: do
    only: [iphone]
    away: true
    text: Programėlėje **Nustatymai** paspauskite **Ekrano laikas** (1).
    image:
      src: media/shared/screentime/open-iphone.svg
      alt: '„iPhone“ telefono nustatymų sąrašas. Šalia padidinta: 1 – apibrėžta eilutė su smėlio laikrodžio ženklu.'
      marked: [Ekrano laikas]
      unmarked: {Nustatymai: earlier}
    tip: Diagramos nėra? Ekrano laikas dar neįjungtas – įjunkite programų ir svetainių veiklą. Laikas bus skaičiuojamas nuo šiandien.
  - title: Paspauskite diagramą
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite diagramą (1). Viršuje pasirinkite **Diena** (2) – žemiau matysite programėles ir jų laiką.
    image:
      src: media/shared/screentime/chart-iphone.svg
      alt: '„iPhone“ telefono ekrano laikas: 2:45 ir septyni stulpeliai. 1 – apibrėžta diagrama. Kitas ekranas: 2 – viršuje apibrėžta dešinioji jungiklio dalis, žemiau programos su laikais 1:20, 0:50, 0:25.'
      marked: [diagramą, Diena]
    tip: Norite riboti? Ekrano laike yra „Prastova“ ir „Programų apribojimai“.
---
Daug laiko užima vaizdo įrašai ar žemėlapiai kelionėje? Tai įprasta. Ką su tuo daryti – ir ar daryti ką nors – sprendžiate jūs.
